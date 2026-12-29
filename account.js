/* Mathevo — authentication, local guest profile and optional cloud sync. */
(() => {
 "use strict";
 const cfg=window.MATHS2_CONFIG||{};
 // Tant que la vente n'est pas ouverte, aucun achat ni essai ne peut être lancé depuis l'application.
 const salesOpen=cfg.salesEnabled!==false;
 const modal=document.getElementById("accountModal");
 const status=document.getElementById("accountStatus");
 const form=document.getElementById("accountForm");
 const signed=document.getElementById("accountSignedIn");
 const open=document.getElementById("accountOpen");
 const close=document.getElementById("accountClose");
 const welcome=document.getElementById("welcomeModal");
 const welcomeForm=document.getElementById("welcomeForm");
 const welcomeStatus=document.getElementById("welcomeStatus");
 if(!modal||!open)return;
 const PROFILE_KEY="maths2_profile_v1";
 const readProfile=()=>{try{return JSON.parse(localStorage.getItem(PROFILE_KEY)||"{}")}catch{return {}}};
 const saveProfile=patch=>{
   const next={...readProfile(),...patch};
   localStorage.setItem(PROFILE_KEY,JSON.stringify(next));
   document.dispatchEvent(new CustomEvent("maths2:profile-updated",{detail:next}));
   return next;
 };
 const setWelcomeMessage=t=>{if(welcomeStatus)welcomeStatus.textContent=t};
 // L'accueil guidé remplace cette fenêtre ; elle ne sert que s'il n'a pas pu se charger.
 const showWelcome=()=>{if(window.MathEvoIntro)return;if(welcome)welcome.hidden=false};
 const hideWelcome=()=>{if(welcome)welcome.hidden=true};
 const showAccount=()=>{modal.hidden=false;document.getElementById("accountEmail")?.focus()};
 const hideAccount=()=>{modal.hidden=true};
 let client=null,session=null,syncTimer=null,premiumActiveState=false,recovering=false,tierState=null,ownerState=false,offersInfo=null;
 const PL=()=>window.MathEvoPlans;
 // Où en est la réponse du serveur : « attente », « visiteur » (personne de connecté), « confirme », ou « echec » (service muet, ou hors ligne).
 // Un service muet n'est pas un refus : acces.js ne dit jamais « il faut Premium » dans ce cas.
 let verification="attente",verifiePour="";
 const sessionGardee=()=>{try{return Object.keys(localStorage).some(key=>/^sb-.+-auth-token$/.test(key)&&!!JSON.parse(localStorage.getItem(key))?.user)}catch{return false}};
 const ready=()=>cfg.accountsEnabled===true&&!!(cfg.supabaseUrl&&cfg.supabaseAnonKey&&window.supabase?.createClient);
 const message=t=>{if(status)status.textContent=t};
 // Les messages d'abonnement s'affichent près des boutons : en haut de la fenêtre, ils passaient inaperçus.
 const planMessage=t=>{const note=document.getElementById("planNote");message(t);if(!note)return;note.textContent=t;note.hidden=!t;if(t)note.scrollIntoView?.({block:"nearest",behavior:"smooth"});};
 let trialDays=0,trialEligible=null,subscriptionState={hasSubscription:false,paymentIssue:false};
 const trialAvailable=()=>salesOpen&&trialDays>0&&premiumActiveState!==true&&trialEligible!==false&&!subscriptionState.hasSubscription;
 const decorateOffers=()=>{
   const on=trialAvailable();
   const banner=document.getElementById("trialBanner");if(banner)banner.hidden=!on;
   document.querySelector?.('[data-plan="monthly_flex"]')?.classList.toggle("has-trial",on);
   document.querySelectorAll("[data-trial-label]").forEach(button=>{button.dataset.defaultLabel=button.dataset.defaultLabel||button.textContent;button.textContent=on?button.dataset.trialLabel:button.dataset.defaultLabel;});
 };
 // Offre de lancement : « Plus que N places » quand le serveur les compte, sinon la mention générale.
 const decorateFounders=()=>{
   const plans=PL();if(!plans)return;
   document.querySelectorAll("[data-founder]").forEach(node=>{const left=offersInfo?.founders?.[node.dataset.founder];node.textContent=plans.founderLine(left);});
   // Une formule dont le tarif n'est pas encore réglé sur le serveur ne se choisit pas.
   if(Array.isArray(offersInfo?.plans))document.querySelectorAll("[data-plan]").forEach(button=>{if(offersInfo.plans.includes(button.dataset.plan))return;button.dataset.absente="1";button.disabled=true;const note=button.querySelector("small");if(note)note.textContent="Bientôt disponible";});
 };
 const openOffers=()=>{if(window.MATHEVO_STORE_BUILD)return;if(!salesOpen){showPreview();return;}showAccount();decorateOffers();const offers=document.querySelector?.(".subscription-preview");setTimeout(()=>offers?.scrollIntoView?.({block:"start",behavior:"smooth"}),60);};
 const firstNameOf=s=>String(s?.user?.user_metadata?.first_name||s?.user?.user_metadata?.full_name||s?.user?.user_metadata?.name||"").trim()||String(readProfile().firstName||"").trim();
 const STORE=window.MathEvoStore;
 const SYNC_META_KEY="maths2_sync_v1";
 const readSyncMeta=()=>{try{return JSON.parse(localStorage.getItem(SYNC_META_KEY)||"null")}catch{return null}};
 // Données qui ne quittent jamais l'appareil : photos de sujets et de copies, pages manuscrites, copies en cours.
 const LOCAL_ONLY=["notes","activeExam","activeColle","examDraft","colleDraft"];
 const forCloud=state=>{const copy={...state};for(const key of LOCAL_ONLY)delete copy[key];return copy;};
 let syncing=false;
 const runSync=async()=>{
   const userId=session.user.id;
   const loaded=STORE.load(localStorage,()=>({}));
   if(loaded.problem)throw new Error("la sauvegarde locale est illisible");
   // Les photos (sujets importés, pages manuscrites) restent sur l'appareil : seule la progression est envoyée.
   const local=forCloud(loaded.state);
   const {data:cloud,error}=await client.from("user_progress").select("state,updated_at").eq("user_id",userId).maybeSingle();
   if(error)throw error;
   const action=STORE.decideSync({local,cloud,meta:readSyncMeta(),userId});
   const remember=(state,cloudUpdatedAt)=>localStorage.setItem(SYNC_META_KEY,JSON.stringify({userId,cloudUpdatedAt,fingerprint:STORE.fingerprint(state)}));
   if(action==="conflict"){message("Synchronisation suspendue : cet appareil et ton compte contiennent des progressions différentes. Rien n'a été écrasé. Exporte une sauvegarde avant de choisir.");return;}
   if(action==="pull"){
     if(!STORE.backupBeforeReplace(localStorage))throw new Error("copie de secours impossible, rien n'a été remplacé");
     const merged={...cloud.state};
     for(const key of LOCAL_ONLY)if(key in loaded.state)merged[key]=loaded.state[key];
     const saved=STORE.persist(localStorage,merged);
     if(!saved.ok)throw saved.error;
     remember(forCloud(merged),cloud.updated_at);
     document.dispatchEvent(new CustomEvent("maths2:state-replaced"));
     message("Progression de ton compte restaurée sur cet appareil.");return;
   }
   if(action==="push"){
     const now=new Date().toISOString(),row={user_id:userId,state:local,updated_at:now};
     // La mise à jour n'a lieu que si la ligne en ligne n'a pas changé depuis sa lecture.
     const query=cloud?client.from("user_progress").update(row).eq("user_id",userId).eq("updated_at",cloud.updated_at):client.from("user_progress").insert(row);
     const {data:written,error:writeError}=await query.select("updated_at");
     if(writeError)throw writeError;
     if(!written?.length){message("La version en ligne vient de changer. Rien n'a été écrasé.");return;}
     remember(local,written[0].updated_at);
   }else if(cloud)remember(local,cloud.updated_at);
   message("Connecté : progression synchronisée avec ton compte.");
 };
 const syncProgress=async()=>{
   if(!client||!session||cfg.progressSyncEnabled!==true||syncing)return;
   syncing=true;
   try{await runSync();}
   catch(e){message("Compte connecté, mais synchronisation non terminée : "+e.message);}
   finally{syncing=false;}
 };
 const callWorker=async(path,body={})=>{
   if(!session?.access_token||!cfg.workerUrl)throw new Error("Le service de compte n'est pas encore configuré.");
   const res=await fetch(cfg.workerUrl.replace(/\/$/,"")+path,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+session.access_token},body:JSON.stringify(body)});
   const data=await res.json().catch(()=>({}));
   if(!res.ok)throw new Error(data.error||"Le service est momentanément indisponible.");
   return data;
 };
 // Dernier statut connu (7 jours) : une panne passagère du service ne retire pas Premium à l'élève.
 const SUB_CACHE="mathevo_sub_cache_v1";
 const readSubCache=id=>{try{const v=JSON.parse(localStorage.getItem(SUB_CACHE)||"null");return v&&v.userId===id&&Date.now()-v.at<7*864e5?v.subscription:null;}catch(e){return null;}};
 const writeSubCache=(id,subscription)=>{try{localStorage.setItem(SUB_CACHE,JSON.stringify({userId:id,at:Date.now(),subscription}));}catch(e){/* stockage plein : on s'en passe */}};
 const fetchSubscription=async()=>{
   let last=null;
   for(let attempt=0;attempt<3;attempt++){
     try{return await callWorker("/api/subscription");}
     catch(error){last=error;if(/session|authentification/i.test(error.message))break;await new Promise(r=>setTimeout(r,1200*(attempt+1)));}
   }
   throw last;
 };
 let lastSubFailed=false;
 const refresh=async(s)=>{
   session=s;
   if(s&&(verification!=="confirme"||verifiePour!==s.user.id))verification="attente";
   // Réglages d'affichage enregistrés avec le compte (aucune donnée sensible).
   if(s)document.dispatchEvent(new CustomEvent("maths2:preferences",{detail:s.user?.user_metadata?.preferences||null}));
   if(s){
     const firstName=firstNameOf(s)||readProfile().firstName;
     if(firstName)saveProfile({firstName,guest:false});
     if(form)form.hidden=true;
     if(signed)signed.hidden=false;
     const nameInput=document.getElementById("accountFirstName");if(nameInput)nameInput.value=firstName||"";
     const billingReady=!!cfg.workerUrl;
     const upgradeButtons=[...document.querySelectorAll("[data-plan]")];
     const manage=document.getElementById("accountManagePlan");
     const feedback=document.getElementById("feedbackSend");
     let subscription=null,subscriptionError=null,usingCache=false;
     if(billingReady){
       try{subscription=await fetchSubscription();writeSubCache(s.user.id,subscription);}
       catch(error){
         subscriptionError=error;console.warn("Statut de l'abonnement :",error);
         const known=readSubCache(s.user.id);
         if(known){subscription=known;usingCache=true;}
       }
     }
     lastSubFailed=!!subscriptionError;
     verification=subscription&&!subscriptionError?"confirme":"echec";verifiePour=s.user.id;
     // Version App Store : rien n'y est vendu, donc aucun accès Premium n'y est ouvert.
     const premiumActive=subscription?.active===true&&window.MATHEVO_STORE_BUILD!==true;
     // Un ancien Worker ne renvoie pas « manageable » : on se fie alors au statut.
     const hasSubscription=premiumActive||subscription?.manageable===true||["past_due","unpaid","incomplete","paused"].includes(subscription?.status);
     const paymentIssue=hasSubscription&&["past_due","unpaid","incomplete","paused"].includes(subscription?.status);
     premiumActiveState=premiumActive;
     tierState=premiumActive?(subscription?.tier||"premium"):null;ownerState=premiumActive&&subscription?.owner===true;
     trialEligible=subscription?subscription.trialEligible===true:false;
     subscriptionState={hasSubscription,paymentIssue};
     decorateOffers();
     document.dispatchEvent(new CustomEvent("maths2:subscription-updated",{detail:{active:premiumActive,tier:tierState,owner:ownerState}}));
     const planStatus=document.getElementById("accountPlanStatus");
     if(planStatus){
       planStatus.title=subscriptionError?String(subscriptionError.message||subscriptionError):"";
       if(subscriptionError&&!usingCache)planStatus.textContent="Statut de l'abonnement momentanément indisponible.";
       else if(premiumActive){
         const end=subscription.currentPeriodEnd?new Date(subscription.currentPeriodEnd):null;
         planStatus.textContent=(PL()?.PLANS[tierState]?.name||"Premium")+" actif"+(end&&!Number.isNaN(end.getTime())?" · prochaine échéance le "+end.toLocaleDateString("fr-FR"):"")+(usingCache?" · dernier statut connu":"");
       }else if(paymentIssue)planStatus.textContent="Abonnement à régulariser : ouvre « Gérer mon abonnement » pour mettre à jour le paiement.";
       else planStatus.textContent="Offre gratuite · aucun abonnement actif";
     }
     // Le Worker vérifie lui-même les abonnements déjà actifs lors du checkout. Une panne ponctuelle de lecture du statut ne doit pas bloquer le bouton d'achat.
     // Les boutons restent cliquables : un clic explique pourquoi aucun second achat n'est proposé.
     upgradeButtons.forEach(button=>{button.disabled=!billingReady||!!button.dataset.absente;});
     if(manage){manage.disabled=!billingReady||!(hasSubscription||subscription?.manageable);manage.textContent=hasSubscription||subscription?.manageable?"Gérer mon abonnement":"Aucun abonnement actif";}
     const cancel=document.getElementById("accountCancelPlan");if(cancel)cancel.hidden=!(billingReady&&hasSubscription);
     if(feedback)feedback.disabled=!billingReady;
     open.textContent="Mon compte · connecté";
     message("Connecté avec "+s.user.email+".");
     if(cfg.progressSyncEnabled===true)await syncProgress();
     else if(subscriptionError&&!usingCache)message("Compte connecté. Impossible de vérifier le statut Premium pour le moment ("+String(subscriptionError.message||subscriptionError).slice(0,120)+").");
     else message("Compte connecté. La progression reste pour le moment enregistrée sur cet appareil.");
   }else{
     // Session gardée mais inutilisable (hors ligne, jeton à renouveler) : ce n'est pas un visiteur.
     verification=sessionGardee()?"echec":"visiteur";verifiePour="";
     premiumActiveState=false;tierState=null;ownerState=false;trialEligible=null;subscriptionState={hasSubscription:false,paymentIssue:false};decorateOffers();
     // Sans session, on est invité : le prénom d'un compte déconnecté n'est plus affiché.
     if(readProfile().guest===false)saveProfile({guest:true});
     document.dispatchEvent(new CustomEvent("maths2:subscription-updated",{detail:{active:false,tier:null,owner:false}}));
     if(form)form.hidden=false;
     if(signed)signed.hidden=true;
     open.textContent="Mon compte";
     document.querySelectorAll("[data-plan]").forEach(button=>{button.disabled=!ready()||!!button.dataset.absente;});
     message(ready()?"Connecte-toi pour retrouver ton compte.":"La création de compte n'est pas disponible pour le moment. Le mode invité reste accessible.");
   }
 };
 // Statut non lu : on réessaie au retour de la connexion et quand l'application revient au premier plan.
 const recheck=()=>{if(session&&lastSubFailed)refresh(session);};
 window.addEventListener?.("online",recheck);
 document.addEventListener?.("visibilitychange",()=>{if(document.visibilityState==="visible")recheck();});
 const recoveryForm=document.getElementById("accountRecovery");
 function showRecovery(){
   showAccount();
   if(form)form.hidden=true;
   if(signed)signed.hidden=true;
   if(recoveryForm)recoveryForm.hidden=false;
   message("Choisis un nouveau mot de passe pour ton compte.");
   document.getElementById("recoveryPassword")?.focus();
 }
 recoveryForm?.addEventListener("submit",async e=>{
   e.preventDefault();
   const first=document.getElementById("recoveryPassword").value,second=document.getElementById("recoveryPasswordAgain").value;
   if(first.length<8){message("Le mot de passe doit contenir au moins 8 caractères.");return;}
   if(first!==second){message("Les deux mots de passe ne sont pas identiques.");return;}
   const button=document.getElementById("recoverySave");if(button)button.disabled=true;
   const {error}=await client.auth.updateUser({password:first});
   if(button)button.disabled=false;
   if(error){message(/same|different/i.test(error.message)?"Choisis un mot de passe différent de l'ancien.":"Le mot de passe n'a pas pu être changé : "+error.message);return;}
   recovering=false;recoveryForm.hidden=true;recoveryForm.reset();
   const {data}=await client.auth.getSession();
   await refresh(data.session);
   message("Mot de passe changé. Tu es connecté.");
 });
 document.getElementById("accountForgot")?.addEventListener("click",async()=>{
   if(!client){message("Le service de compte n'est pas disponible.");return;}
   const email=document.getElementById("accountEmail").value.trim();
   if(!/^\S+@\S+\.\S+$/.test(email)){message("Saisis ton adresse e-mail ci-dessus, puis clique de nouveau sur « Mot de passe oublié ».");document.getElementById("accountEmail")?.focus();return;}
   const button=document.getElementById("accountForgot");if(button)button.disabled=true;
   const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:window.MATHEVO_STORE_BUILD?"https://mathevo.mathevoapp.workers.dev/app":location.origin+location.pathname});
   // Même réponse que le compte existe ou non : on ne révèle pas quelles adresses sont inscrites.
   if(error&&/rate|seconds|too many|limit/i.test(error.message))message("Trop de demandes pour le moment. Réessaie dans quelques minutes.");
   else if(error)message("L'e-mail n'a pas pu être envoyé. Réessaie plus tard.");
   else message("Si un compte existe pour cette adresse, un e-mail avec un lien vient d'être envoyé. Pense à regarder tes courriers indésirables.");
   setTimeout(()=>{if(button)button.disabled=false;},30000);
 });
 // Vente fermée : les offres renvoient vers la page d'aperçu.
 function showPreview(){const close=document.getElementById("accountClose");close?.click();location.hash="premium";}
 // Signalement d'une erreur.
 const reportModal=document.getElementById("reportModal"),reportStatus=document.getElementById("reportStatus");
 const closeReport=()=>{if(reportModal)reportModal.hidden=true;};
 document.getElementById("reportOpen")?.addEventListener("click",()=>{
   if(!reportModal)return;
   reportModal.hidden=false;
   if(reportStatus)reportStatus.textContent=session?"":"Connecte-toi à ton compte pour envoyer un signalement.";
   document.getElementById("reportText")?.focus();
 });
 document.getElementById("reportClose")?.addEventListener("click",closeReport);
 document.getElementById("reportCancel")?.addEventListener("click",closeReport);
 reportModal?.addEventListener("click",e=>{if(e.target===reportModal)closeReport();});
 document.getElementById("reportSend")?.addEventListener("click",async()=>{
   const text=String(document.getElementById("reportText").value||"").trim();
   if(!session){if(reportStatus)reportStatus.textContent="Connecte-toi à ton compte pour envoyer un signalement.";hideReportThenAccount();return;}
   if(text.length<5){if(reportStatus)reportStatus.textContent="Décris l'erreur en quelques mots (5 caractères minimum).";return;}
   const where=(document.getElementById("crumb")?.textContent||"").trim()+" "+location.hash;
   const button=document.getElementById("reportSend");if(button)button.disabled=true;
   try{
     await window.Maths2Account.report(document.getElementById("reportKind").value,"[Page : "+where.trim()+"] "+text);
     document.getElementById("reportText").value="";
     if(reportStatus)reportStatus.textContent="Merci, ton signalement est envoyé.";
     setTimeout(closeReport,1400);
   }catch(error){if(reportStatus)reportStatus.textContent="Envoi impossible : "+error.message;}
   finally{if(button)button.disabled=false;}
 });
 function hideReportThenAccount(){closeReport();showAccount();message("Connecte-toi pour envoyer ton signalement, puis recommence.");}
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&reportModal&&!reportModal.hidden)closeReport();});
 // Lien de réinitialisation expiré ou déjà utilisé.
 if(/error_code=otp_expired|error_description=/.test(location.hash)){setTimeout(()=>{showAccount();message("Ce lien n'est plus valable. Clique sur « Mot de passe oublié » pour en recevoir un nouveau.");},400);}
 open.addEventListener("click",showAccount);
 close?.addEventListener("click",hideAccount);
 modal.addEventListener("click",e=>{if(e.target===modal)hideAccount()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)hideAccount()});
 document.getElementById("welcomeGuest")?.addEventListener("click",()=>{
   const firstName=String(document.getElementById("welcomeFirstName")?.value||"").trim();
   if(!firstName){setWelcomeMessage("Indique ton prénom pour personnaliser ton espace.");document.getElementById("welcomeFirstName")?.focus();return;}
   saveProfile({firstName,guest:true});
   hideWelcome();
 });
 document.getElementById("welcomeLogin")?.addEventListener("click",()=>{
   hideWelcome();showAccount();message("Connecte-toi avec ton compte Mathevo.");
 });
 welcomeForm?.addEventListener("submit",async e=>{
   e.preventDefault();
   if(!ready()){setWelcomeMessage("La création de compte n'est pas disponible pour le moment. Tu peux continuer en invité.");return;}
   const firstName=String(document.getElementById("welcomeFirstName").value||"").trim();
   const email=String(document.getElementById("welcomeEmail").value||"").trim();
   const password=document.getElementById("welcomePassword").value;
   if(!firstName){setWelcomeMessage("Saisis ton prénom.");return;}
   if(password.length<8){setWelcomeMessage("Le mot de passe doit contenir au moins 8 caractères.");return;}
   const button=document.getElementById("welcomeCreate");if(button)button.disabled=true;
   setWelcomeMessage("Création de ton compte…");
   try{
     const {data,error}=await client.auth.signUp({email,password,options:{data:{first_name:firstName}}});
     if(error)throw error;
     saveProfile({firstName,guest:false});
     if(data.session){await refresh(data.session);hideWelcome();}
     else{hideWelcome();showAccount();message("Compte créé. Vérifie ta boîte mail pour confirmer ton adresse, puis connecte-toi.");}
   }catch(err){setWelcomeMessage(err.message||"Impossible de créer le compte pour le moment.");}
   finally{if(button)button.disabled=false;}
 });
 form?.addEventListener("submit",async e=>{
   e.preventDefault();
   if(!client){message("Le service de compte n'est pas disponible.");return;}
   const email=document.getElementById("accountEmail").value.trim(),password=document.getElementById("accountPassword").value;
   const {data,error}=await client.auth.signInWithPassword({email,password});
   if(error){message(error.message);return;}
   await refresh(data.session);
 });
 document.getElementById("accountSignUp")?.addEventListener("click",async()=>{
   if(!client){message("Le service de compte n'est pas disponible.");return;}
   const email=document.getElementById("accountEmail").value.trim(),password=document.getElementById("accountPassword").value;
   if(!email||password.length<8){message("Saisis un e-mail et un mot de passe d'au moins 8 caractères.");return;}
   const firstName=readProfile().firstName||"";
   const {data,error}=await client.auth.signUp({email,password,options:{data:{first_name:firstName}}});
   if(error){message(error.message);return;}
   message(data.session?"Compte créé.":"Compte créé : vérifie ton e-mail pour confirmer l'inscription.");
   if(data.session)await refresh(data.session);
 });
 // Un seul paiement en préparation à la fois : les boutons sont bloqués jusqu'à la redirection ou l'erreur.
 let checkoutPending=false;
 const startCheckout=async plan=>{
   if(!salesOpen){planMessage("L'abonnement Premium sera bientôt disponible.");return;}
   if(!session){message("Connecte-toi ou crée un compte ci-dessus pour choisir ton abonnement.");const email=document.getElementById("accountEmail");email?.scrollIntoView({block:"center"});email?.focus();return;}
   if(premiumActiveState){planMessage(/^(coach|elite)_/.test(plan)?"Tu as déjà un abonnement : pour changer d'offre, ouvre « Gérer mon abonnement ».":"Tu as déjà Premium : aucun second abonnement n'est nécessaire.");return;}
   if(subscriptionState.paymentIssue){planMessage("Un abonnement est à régulariser : utilise « Gérer mon abonnement » ci-dessus.");return;}
   const trial=plan==="monthly_flex"&&trialAvailable();
   if(plan.endsWith("monthly_commit")){const prix=PL().PLANS[/^(coach|elite)_/.exec(plan)?.[1]||"premium"].tarifs;if(!confirm("Engagement de 12 mois : "+prix.monthly_commit+" par mois, soit "+prix.total+" au total. La résiliation n'est pas possible avant la fin. Continuer ?"))return;}
   if(checkoutPending)return;
   checkoutPending=true;
   const buttons=[...document.querySelectorAll("[data-plan]")];
   const previous=buttons.map(button=>button.disabled);
   buttons.forEach(button=>{button.disabled=true;});
   let redirecting=false;
   try{planMessage("Préparation du paiement sécurisé…");const data=await callWorker("/api/checkout",{plan,trial});
     if(trial&&data.trialDays!==7)planMessage("L'essai gratuit n'a pas pu être appliqué. Aucun paiement n'a été lancé.");
     else if(data.url){redirecting=true;location.href=data.url;}else planMessage("Stripe n'a pas retourné de lien de paiement.");}
   catch(e){planMessage(e.message);}
   finally{if(!redirecting){checkoutPending=false;buttons.forEach((button,i)=>{button.disabled=previous[i];});}}
 };
 // Retour arrière depuis Stripe (page restaurée du cache) : on rend la main à l'élève.
 window.addEventListener?.("pageshow",event=>{if(event.persisted&&checkoutPending){checkoutPending=false;if(session)refresh(session);}});
 if(!salesOpen){
   const soon=document.createElement?.("button"),groups=document.querySelector?.(".subscription-preview .offer-groups");
   if(soon&&groups){soon.type="button";soon.className="btn primary sales-soon";soon.disabled=true;soon.textContent="Bientôt disponible";groups.replaceWith(soon);
     const look=document.createElement("button");look.type="button";look.className="btn ghost sales-soon";look.textContent="Voir les abonnements";look.onclick=showPreview;soon.after?.(look);}
   document.querySelectorAll?.("[data-tier-cta]").forEach(slot=>{const b=document.createElement("button");b.type="button";b.className="btn primary sales-soon";b.disabled=true;b.textContent="Bientôt disponible";slot.replaceChildren(b);});
   const note=document.querySelector?.(".subscription-preview > .subscription-note");
   if(note)note.textContent="Les abonnements ne sont pas encore ouverts à la vente.";
 }
 document.querySelectorAll("[data-plan]").forEach(button=>button.addEventListener("click",()=>startCheckout(button.dataset.plan)));
 document.getElementById("accountDelete")?.addEventListener("click",async()=>{
   if(!confirm("Supprimer définitivement ton compte, ta progression en ligne et tes données ? Cette action est irréversible."))return;
   try{
     await callWorker("/api/account/delete",{confirm:"SUPPRIMER"});
     await client?.auth.signOut({scope:"local"});
     await refresh(null);
     message("Ton compte a été supprimé.");
   }catch(e){message(e.message);}
 });
 document.getElementById("feedbackSend")?.addEventListener("click",async()=>{
   const messageText=document.getElementById("feedbackMessage").value.trim();
   if(messageText.length<5){message("Écris un retour d'au moins 5 caractères.");return;}
   try{
     await callWorker("/api/feedback",{category:document.getElementById("feedbackCategory").value,rating:Number(document.getElementById("feedbackRating").value),message:messageText});
     document.getElementById("feedbackMessage").value="";
     message("Merci ! Ton retour a bien été transmis à l'équipe Mathevo.");
   }catch(e){message(e.message);}
 });
 document.getElementById("accountSaveName")?.addEventListener("click",async()=>{
   const firstName=String(document.getElementById("accountFirstName")?.value||"").trim();
   if(!firstName){message("Saisis ton prénom.");return;}
   saveProfile({firstName,guest:false});
   if(client&&session){
     const {data,error}=await client.auth.updateUser({data:{first_name:firstName,full_name:firstName}});
     if(error){message("Prénom enregistré sur cet appareil, mais pas sur le compte : "+error.message);return;}
     session=data.user?{...session,user:data.user}:session;
   }
   message("Prénom enregistré : "+firstName+".");
 });
 document.getElementById("accountSignOut")?.addEventListener("click",async()=>{
   const wipe=document.getElementById("accountWipeOnSignOut")?.checked===true;
   if(wipe&&!confirm("Effacer de cet appareil la progression, les notes et le prénom ? Cette action est définitive : exporte une sauvegarde avant si tu en as besoin."))return;
   await client?.auth.signOut();
   if(wipe){
     [STORE.KEY,STORE.CORRUPT_KEY,STORE.BEFORE_REPLACE_KEY,SYNC_META_KEY,PROFILE_KEY].forEach(key=>localStorage.removeItem(key));
     document.dispatchEvent(new CustomEvent("maths2:state-replaced"));
   }
   await refresh(null);
   if(wipe)message("Déconnecté. Les données MathEvo de cet appareil ont été effacées.");
 });
 // Résiliation : page de confirmation hébergée par Stripe.
 document.getElementById("accountCancelPlan")?.addEventListener("click",async()=>{
   try{message("Ouverture de la résiliation…");const data=await callWorker("/api/portal",{flow:"cancel"});if(data.url)location.href=data.url;}catch(e){message(e.message);}
 });
 document.getElementById("accountManagePlan")?.addEventListener("click",async()=>{
   try{const data=await callWorker("/api/portal");if(data.url)location.href=data.url;}catch(e){message(e.message);}
 });
 const savePreferences=async preferences=>{
   if(!client||!session)throw new Error("non connecté");
   const {error}=await client.auth.updateUser({data:{preferences}});
   if(error)throw error;
 };
 // Annonce de l'essai seulement si le serveur de paiement sait l'appliquer.
 if(cfg.workerUrl&&typeof fetch==="function")Promise.resolve(fetch(cfg.workerUrl.replace(/\/$/,"")+"/api/offers")).then(res=>res.ok?res.json():null).then(data=>{trialDays=data?.trialDays===7?7:0;offersInfo=data;decorateOffers();decorateFounders();document.dispatchEvent(new CustomEvent("maths2:services"));}).catch(()=>{});
 document.getElementById("trialStart")?.addEventListener("click",()=>startCheckout("monthly_flex"));
 // Boutons « Découvrir Premium » et « Signaler une erreur » placés dans les pages.
 document.addEventListener("click",e=>{
   if(e.target.closest?.("[data-offers]")){openOffers();return;}
   const report=e.target.closest?.("[data-report]");
   if(!report||!reportModal)return;
   const kind=document.getElementById("reportKind"),text=document.getElementById("reportText");
   if(kind)kind.value=report.dataset.report||"autre";
   if(text&&report.dataset.about)text.value="[À propos de : "+report.dataset.about+"] ";
   document.getElementById("reportOpen")?.click();
 });
 window.Maths2Account={openOffers,decorateOffers,savePreferences,report:(category,text)=>callWorker("/api/feedback",{category,rating:3,message:text}),get email(){return session?.user?.email||""},get isPremium(){return premiumActiveState===true},get tier(){return tierState},get isOwner(){return ownerState===true},get verification(){return verification},get services(){return offersInfo},verifie:()=>session?refresh(session):Promise.resolve(),ouvre:showAccount,hasTier:min=>premiumActiveState===true&&!!PL()&&PL().atLeast(tierState||"premium",min),call:(path,body)=>callWorker(path,body),rpc:async(name,args)=>client?client.rpc(name,args):{data:null,error:{code:"",message:""}},get userId(){return session?.user?.id||""},get accessToken(){return session?.access_token||null},sync:syncProgress,scheduleSync:()=>{clearTimeout(syncTimer);syncTimer=setTimeout(()=>syncProgress(),1800)},checkout:async plan=>callWorker("/api/checkout",{plan})};
 if(ready()){
   client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
   client.auth.onAuthStateChange((event,s)=>{
     if(event==="PASSWORD_RECOVERY"){recovering=true;showRecovery();}
     refresh(s);
   });
   // Retour à l'application : si un autre appareil a avancé, la progression est mise à jour.
   document.addEventListener("visibilitychange",()=>{if(!document.hidden)syncProgress();});
   client.auth.getSession().then(async({data})=>{
     await refresh(data.session);
     if(!data.session&&!readProfile().firstName)showWelcome();
   }).catch(()=>{if(!readProfile().firstName)showWelcome()});
 }else{
   verification=sessionGardee()?"echec":"visiteur";
   setTimeout(()=>document.dispatchEvent(new CustomEvent("maths2:subscription-updated",{detail:{active:false,tier:null,owner:false}})),0);
   message("Tu peux utiliser Mathevo en invité. La création de compte sera disponible lorsque le service sera activé.");
   if(!readProfile().firstName)showWelcome();
   const signUp=document.getElementById("accountSignUp");
   if(signUp)signUp.disabled=true;
   const signIn=document.getElementById("accountSignIn");
   if(signIn)signIn.disabled=true;
 }
 const payment=new URLSearchParams(location.search).get("payment");
 if(payment==="success"||payment==="cancelled"){
   showAccount();
   const note=document.getElementById("accountPaymentReturn");
   if(note){note.hidden=false;note.textContent=payment==="success"?"Retour du paiement. L'accès Premium s'active dès que Stripe le confirme au serveur ; recharge la page si le statut n'a pas changé.":"Paiement annulé : aucun changement n'a été fait.";}
 }
 if(location.hash==="#account")showAccount();
})();
