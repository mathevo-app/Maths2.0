/* Mathevo Cloudflare Worker — auth-protected Stripe + feedback API.
   Secrets/configuration à définir dans les variables d'environnement Cloudflare:
   SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY,
   STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET,
   STRIPE_PRICE_MONTHLY (14,99 €, engagement 12 mois), STRIPE_PRICE_MONTHLY_FLEX (16,99 €, sans engagement),
   STRIPE_PRICE_ANNUAL (125,99 €/an, reconduit), STRIPE_PRICE_ANNUAL_FLEX (144,99 €, un an sans reconduction),
   TUTOR_INTERNAL_SECRET, APP_URL, ALLOWED_ORIGIN.
   Coach, mêmes quatre formules : STRIPE_PRICE_COACH_MONTHLY (39,99 €, engagement 12 mois), STRIPE_PRICE_COACH_MONTHLY_FLEX (42,99 €),
   STRIPE_PRICE_COACH_ANNUAL (335,99 €/an, reconduit), STRIPE_PRICE_COACH_ANNUAL_FLEX (366,99 €, un an sans reconduction).
   Élite : STRIPE_PRICE_ELITE_MONTHLY (79,99 €, engagement 12 mois), STRIPE_PRICE_ELITE_MONTHLY_FLEX (84,99 €),
   STRIPE_PRICE_ELITE_ANNUAL (671,99 €/an, reconduit), STRIPE_PRICE_ELITE_ANNUAL_FLEX (724,99 €, un an sans reconduction).
   Une formule sans tarif réglé affiche « Bientôt disponible » ; les autres se vendent normalement.
   Offre « 10 premiers clients à -80 % » : STRIPE_COUPON_PREMIUM, STRIPE_COUPON_COACH, STRIPE_COUPON_ELITE (identifiants de coupons Stripe
   à 80 % avec « max_redemptions » = 10). Un coupon absent ou épuisé n'est simplement pas appliqué.
   Tâche cron (hebdomadaire) : e-mail aux parents, voir weeklyParentEmails.
   Facultatif : OWNER_USER_IDS (UID Supabase du propriétaire, séparés par des virgules : Premium sans abonnement).
   Facultatif : RESEND_API_KEY (secret) et REPORT_EMAIL, pour recevoir un e-mail à chaque signalement.
   Facultatif : MAIL_FROM (ex. « MathEvo <suivi@mondomaine.fr> »), une adresse d'un domaine vérifié chez Resend : sans elle, Resend refuse
   d'écrire aux parents, et l'application ne propose pas l'envoi par e-mail.
   ALLOW_TEST_MODE="true" uniquement pendant les essais : sans elle, une clé Stripe de test n'accorde rien.
*/
// Statuts pour lesquels un abonnement existe déjà : un second achat provoquerait un double débit.
const OPEN_STATUSES=["active","trialing","past_due","unpaid","incomplete","paused"];
const ACTIVE_STATUSES=["active","trialing"];
const FREE_MESSAGES=20;
// Comparaison à durée constante.
const sameText=(a,b)=>{if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;};
// Si un webhook de fin d'abonnement se perd, l'accès ne reste pas ouvert indéfiniment.
const GRACE_MS=3*86400000;
// Les cartes de test sont publiques : en mode test, personne n'obtient Premium sauf autorisation explicite.
const testBlocked=env=>/^(sk|rk)_test_/.test(env.STRIPE_SECRET_KEY||"")&&env.ALLOW_TEST_MODE!=="true";
// Formule choisie dans l'application → variable contenant son tarif Stripe.
const PLANS={monthly_flex:"STRIPE_PRICE_MONTHLY_FLEX",monthly_commit:"STRIPE_PRICE_MONTHLY",annual_flex:"STRIPE_PRICE_ANNUAL_FLEX",annual_commit:"STRIPE_PRICE_ANNUAL",
 coach_monthly_flex:"STRIPE_PRICE_COACH_MONTHLY_FLEX",coach_monthly_commit:"STRIPE_PRICE_COACH_MONTHLY",coach_annual_flex:"STRIPE_PRICE_COACH_ANNUAL_FLEX",coach_annual_commit:"STRIPE_PRICE_COACH_ANNUAL",
 elite_monthly_flex:"STRIPE_PRICE_ELITE_MONTHLY_FLEX",elite_monthly_commit:"STRIPE_PRICE_ELITE_MONTHLY",elite_annual_flex:"STRIPE_PRICE_ELITE_ANNUAL_FLEX",elite_annual_commit:"STRIPE_PRICE_ELITE_ANNUAL"};
// Paliers : Premium, Coach et Élite. Un palier plus haut inclut tout ce que donnent les précédents.
const TIER_RANK={premium:1,coach:2,elite:3};
const tierOfPlan=plan=>/^(coach|elite)_/.exec(plan)?.[1]||"premium";
// Formule à laquelle correspond un tarif Stripe ("" s'il est inconnu).
const planOfPrice=(env,priceId)=>priceId&&Object.keys(PLANS).find(plan=>env[PLANS[plan]]===priceId)||"";
const tierOfPrice=(env,priceId)=>tierOfPlan(planOfPrice(env,priceId));
// Mensuel avec engagement de 12 mois ; annuel d'un an, sans reconduction.
const isCommitted=plan=>plan.endsWith("monthly_commit"),isOneYear=plan=>plan.endsWith("annual_flex");
const COMMITTED_PRICE={premium:"14,99",coach:"39,99",elite:"79,99"};
const atLeast=(tier,min)=>(TIER_RANK[tier]||0)>=TIER_RANK[min];
// Offre de lancement : un coupon Stripe par palier (limité à 10 utilisations dans Stripe), -80 % pour les 10 premiers clients.
const FOUNDER_COUPONS={premium:"STRIPE_COUPON_PREMIUM",coach:"STRIPE_COUPON_COACH",elite:"STRIPE_COUPON_ELITE"};
const FOUNDER_PLACES=10;
const couponCache=new Map();
// Places restantes sur le coupon d'un palier : null si le coupon n'existe pas ou n'est plus valable.
async function founderLeft(env,tier){
 const id=env[FOUNDER_COUPONS[tier]];
 if(!id)return null;
 const hit=couponCache.get(id);if(hit&&Date.now()-hit.at<60000)return hit.left;
 let left=null;
 try{
  const r=await fetch("https://api.stripe.com/v1/coupons/"+encodeURIComponent(id),{headers:{Authorization:"Bearer "+env.STRIPE_SECRET_KEY}});
  const c=await r.json().catch(()=>null);
  if(r.ok&&c&&c.valid!==false){const max=Number(c.max_redemptions)||FOUNDER_PLACES;left=Math.max(0,max-(Number(c.times_redeemed)||0));if(!left)left=null;}
 }catch(e){console.error("Lecture du coupon impossible :",e);}
 couponCache.set(id,{at:Date.now(),left});
 return left;
}
const COMMITMENT_MONTHS=12;
// Essai gratuit : une seule formule, sans engagement, et seulement pour un premier abonnement.
const TRIAL_DAYS=7,TRIAL_PLAN="monthly_flex";
const knownPrices=env=>Object.values(PLANS).map(name=>env[name]).filter(Boolean);
// Premium = statut actif ET un de nos deux tarifs ET échéance non dépassée. En cas de doute : refus.
// Propriétaire de l'application : OWNER_USER_IDS = identifiants de compte (UID Supabase) séparés par des virgules.
// Ces comptes ont Premium sans abonnement Stripe ; aucun navigateur ne peut s'y ajouter, la variable n'existe que côté serveur.
const isOwner=(env,userId)=>!!userId&&String(env.OWNER_USER_IDS||"").split(",").map(id=>id.trim()).filter(Boolean).includes(userId);
const entitled=(env,row)=>{
 if(testBlocked(env)||!row||!ACTIVE_STATUSES.includes(row.status))return false;
 if(!knownPrices(env).includes(row.price_id))return false;
 const end=Date.parse(row.current_period_end);
 return Number.isFinite(end)&&end+GRACE_MS>Date.now();
};
const subscriptionRow=async(env,userId)=>(await db(env,"user_subscriptions?select=status,price_id,current_period_end,stripe_customer_id,stripe_subscription_id&user_id=eq."+encodeURIComponent(userId)))?.[0];
// Erreur dont le message peut être montré à l'utilisateur. Toute autre erreur reste dans les journaux.
class PublicError extends Error{constructor(message,status=400){super(message);this.status=status;}}
// Une origine ne contient pas de chemin ; sans configuration, aucune origine n'est autorisée.
const allowedOrigin=env=>{try{return new URL(env.ALLOWED_ORIGIN||env.APP_URL).origin}catch{return "null"}};
const cors=(env)=>({"Access-Control-Allow-Origin":allowedOrigin(env),"Access-Control-Allow-Headers":"Authorization,Content-Type,Stripe-Signature,X-Tutor-Internal-Secret","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Vary":"Origin"});
const json=(data,status=200,env={})=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...cors(env)}});
const withQuery=(address,key,value)=>{const url=new URL(address);url.searchParams.set(key,value);return url.toString();};
// Plafonds de taille : les corps légitimes sont petits (évènement Stripe compris).
const MAX_BODY=16*1024,MAX_WEBHOOK_BODY=1024*1024;
async function readText(request,max){
 if(Number(request.headers.get("Content-Length")||0)>max)throw new PublicError("Requête trop volumineuse.",413);
 const text=await request.text();
 if(text.length>max)throw new PublicError("Requête trop volumineuse.",413);
 return text;
}
async function readJson(request){
 const text=await readText(request,MAX_BODY);
 try{const data=JSON.parse(text);return data&&typeof data==="object"?data:{};}catch{return {};}
}
// Limitation de débit par compte, au mieux : le compteur est propre à chaque instance du Worker.
const WINDOW_MS=10*60*1000,hits=new Map();
function rateLimit(key,max){
 const now=Date.now(),recent=(hits.get(key)||[]).filter(t=>now-t<WINDOW_MS);
 if(recent.length>=max){hits.set(key,recent);throw new PublicError("Trop de requêtes. Réessaie dans quelques minutes.",429);}
 recent.push(now);hits.set(key,recent);
 if(hits.size>5000)for(const [k,v] of hits)if(now-v[v.length-1]>WINDOW_MS)hits.delete(k);
}
async function userFromRequest(request,env){
 const token=(request.headers.get("Authorization")||"").replace(/^Bearer\s+/i,"");
 if(!token)throw new PublicError("Authentification requise.",401);
 const r=await fetch(env.SUPABASE_URL+"/auth/v1/user",{headers:{apikey:env.SUPABASE_ANON_KEY,Authorization:"Bearer "+token}});
 if(!r.ok)throw new PublicError("Session invalide ou expirée.",401);
 const user=await r.json();
 if(!user?.id)throw new PublicError("Session invalide ou expirée.",401);
 return user;
}
async function db(env,path,options={}){
 const r=await fetch(env.SUPABASE_URL+"/rest/v1/"+path,{...options,headers:{apikey:env.SUPABASE_SERVICE_ROLE_KEY,Authorization:"Bearer "+env.SUPABASE_SERVICE_ROLE_KEY,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates,return=representation",...(options.headers||{})}});
 const t=await r.text();if(!r.ok)throw new Error("Erreur base de données: "+t);return t?JSON.parse(t):null;
}
// idempotencyKey : deux requêtes identiques et simultanées (double clic, deux onglets) reçoivent le même objet Stripe.
async function stripe(env,path,body,idempotencyKey){
 const headers={Authorization:"Bearer "+env.STRIPE_SECRET_KEY,"Content-Type":"application/x-www-form-urlencoded"};
 if(idempotencyKey)headers["Idempotency-Key"]=idempotencyKey;
 const r=await fetch("https://api.stripe.com/v1/"+path,{method:"POST",headers,body:new URLSearchParams(body)});
 const data=await r.json();if(!r.ok)throw new Error("Erreur Stripe : "+(data.error?.message||r.status));return data;
}
async function stripeList(env,path,query){
 const r=await fetch("https://api.stripe.com/v1/"+path+"?"+new URLSearchParams(query),{headers:{Authorization:"Bearer "+env.STRIPE_SECRET_KEY}});
 const data=await r.json().catch(()=>null);
 if(!r.ok||!Array.isArray(data?.data))throw new Error("Lecture Stripe impossible ("+path+", HTTP "+r.status+").");
 return data.data;
}
// Un client créé en mode test n'existe pas en mode réel (et inversement). Seule une absence certaine
// renvoie false : toute autre erreur interrompt l'achat.
async function customerExists(env,id){
 const r=await fetch("https://api.stripe.com/v1/customers/"+encodeURIComponent(id),{headers:{Authorization:"Bearer "+env.STRIPE_SECRET_KEY}});
 const data=await r.json().catch(()=>null);
 if(r.ok&&data)return !data.deleted;
 if(r.status===404&&data?.error?.code==="resource_missing")return false;
 throw new Error("Lecture du client Stripe impossible (HTTP "+r.status+").");
}
// L'état de référence est toujours relu chez Stripe : l'ordre ou la répétition des webhooks est alors sans effet.
async function readSubscription(env,id){
 const r=await fetch("https://api.stripe.com/v1/subscriptions/"+encodeURIComponent(id),{headers:{Authorization:"Bearer "+env.STRIPE_SECRET_KEY}});
 const data=await r.json().catch(()=>null);
 if(!r.ok||!data||typeof data.status!=="string")throw new Error("Lecture de l'abonnement impossible (HTTP "+r.status+").");
 return data;
}
// Portail Stripe sans bouton de résiliation, pour la durée de l'engagement. Créé une seule fois.
async function committedPortal(env){
 const r=await fetch("https://api.stripe.com/v1/billing_portal/configurations?limit=100&active=true",{headers:{Authorization:"Bearer "+env.STRIPE_SECRET_KEY}});
 const list=await r.json().catch(()=>null);
 if(!r.ok||!Array.isArray(list?.data))throw new Error("Lecture des portails Stripe impossible (HTTP "+r.status+").");
 const found=list.data.find(c=>c.metadata?.mathevo==="committed");
 if(found)return found.id;
 const created=await stripe(env,"billing_portal/configurations",{"features[payment_method_update][enabled]":"true","features[invoice_history][enabled]":"true","features[subscription_cancel][enabled]":"false","metadata[mathevo]":"committed"});
 return created.id;
}
// Vrai tant que les douze premiers mois d'un abonnement mensuel avec engagement ne sont pas écoulés, quel que soit le palier.
function underCommitment(env,sub){
 if(!isCommitted(planOfPrice(env,sub.items?.data?.[0]?.price?.id)))return false;
 const start=Number(sub.start_date||sub.created);
 if(!start)return true;
 const end=new Date(start*1000);end.setUTCMonth(end.getUTCMonth()+COMMITMENT_MONTHS);
 return Date.now()<end.getTime();
}
async function syncSubscription(env,userId,subscriptionId,customerId,isNew){
 const sub=await readSubscription(env,subscriptionId);
 // L'abonnement doit appartenir à cet utilisateur : celui qu'indique Stripe fait foi.
 if(sub.metadata?.supabase_user_id&&sub.metadata.supabase_user_id!==userId)return;
 // Formule annuelle sans reconduction : elle s'arrête d'elle-même à la fin de l'année payée.
 if(isNew&&isOneYear(planOfPrice(env,sub.items?.data?.[0]?.price?.id))&&!sub.cancel_at_period_end&&ACTIVE_STATUSES.includes(sub.status)){
  await stripe(env,"subscriptions/"+encodeURIComponent(subscriptionId),{cancel_at_period_end:"true"});
 }
 const stored=(await db(env,"user_subscriptions?select=stripe_subscription_id,status&user_id=eq."+encodeURIComponent(userId)))?.[0];
 // Un ancien abonnement ne doit pas remplacer un plus récent : ni un actif par un inactif,
 // ni un abonnement encore ouvert (impayé, en pause…) par un terminé, ce qui rouvrirait l'achat.
 const replaces=list=>list.includes(stored.status)&&!list.includes(sub.status);
 if(stored&&stored.stripe_subscription_id!==subscriptionId&&(replaces(ACTIVE_STATUSES)||replaces(OPEN_STATUSES)))return;
 const end=sub.current_period_end||sub.items?.data?.[0]?.current_period_end;
 await db(env,"user_subscriptions?on_conflict=user_id",{method:"POST",body:JSON.stringify({user_id:userId,stripe_customer_id:customerId||sub.customer,stripe_subscription_id:subscriptionId,status:sub.status,price_id:sub.items?.data?.[0]?.price?.id||null,current_period_end:end?new Date(end*1000).toISOString():null,updated_at:new Date().toISOString()})});
}
async function verifyStripe(request,secret,body){
 const sig=request.headers.get("Stripe-Signature")||"";
 const parts=sig.split(",").map(x=>x.trim().split("="));
 const timestamp=parts.find(([key])=>key==="t")?.[1];
 const signatures=parts.filter(([key])=>key==="v1").map(([,value])=>value);
 if(!timestamp||!/^\d+$/.test(timestamp)||!signatures.length||!secret)return false;
 if(Math.abs(Date.now()/1000-Number(timestamp))>300)return false;
 const encoder=new TextEncoder(),key=await crypto.subtle.importKey("raw",encoder.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 const digest=await crypto.subtle.sign("HMAC",key,encoder.encode(timestamp+"."+body));
 const hex=[...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");
 // Comparaison à durée constante.
 return signatures.some(signature=>{if(signature.length!==hex.length)return false;let difference=0;for(let i=0;i<hex.length;i++)difference|=signature.charCodeAt(i)^hex.charCodeAt(i);return difference===0;});
}
// Alerte e-mail à chaque signalement. Sans RESEND_API_KEY et REPORT_EMAIL, rien n'est envoyé.
// Un échec d'envoi ne fait pas échouer le signalement : il est déjà enregistré.
async function notifyReport(env,category,message){
 if(!env.RESEND_API_KEY||!env.REPORT_EMAIL)return;
 try{
  const r=await fetch("https://api.resend.com/emails",{method:"POST",signal:AbortSignal.timeout(5000),headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:"MathEvo <onboarding@resend.dev>",to:[env.REPORT_EMAIL],subject:"MathEvo : signalement ("+category+")",text:message+"\n\nTous les signalements : Supabase > Table Editor > beta_feedback."})});
  if(!r.ok)console.error("Alerte de signalement refusée (HTTP "+r.status+").");
 }catch(e){console.error("Alerte de signalement impossible :",e);}
}
// ===== Avis des élèves (page « Avis », table app_reviews) =====
// Un avis par compte, relu par le propriétaire avant publication. Une note basse n'est jamais un motif de refus : les motifs sont fixés ici.
const AVIS_MAX=600,AVIS_MOTIFS={insulte:"Propos insultants ou haineux",perso:"Information personnelle",horssujet:"Sans rapport avec MathEvo",pub:"Publicité ou lien"};
const avisPublic=r=>({rating:r.rating,message:r.message||"",firstName:r.first_name||"",date:r.updated_at,reply:r.reply||""});
const avisMien=r=>r?{...avisPublic(r),status:r.status,reason:AVIS_MOTIFS[r.reason]||""}:null;
// Moyenne et répartition des avis publiés, sans aucun identifiant de compte. Au-delà de 1000 avis (limite de lecture de Supabase), les 1000 plus récents comptent.
async function avisPublies(request,env){
 rateLimit("avis:"+(request.headers.get("CF-Connecting-IP")||"inconnue"),60);
 const rows=await db(env,"app_reviews?select=rating,message,first_name,reply,updated_at&status=eq.published&order=updated_at.desc&limit=1000")||[];
 const split=[0,0,0,0,0];for(const r of rows)split[r.rating-1]++;
 const average=rows.length?Math.round(10*rows.reduce((n,r)=>n+r.rating,0)/rows.length)/10:null;
 return json({count:rows.length,average,split,reviews:rows.slice(0,50).map(avisPublic)},200,env);
}
async function avisRoutes(request,env,url){
 const user=await userFromRequest(request,env),owner=isOwner(env,user.id),uid=encodeURIComponent(user.id),action=url.pathname.slice("/api/avis/".length);
 rateLimit("avis-compte:"+user.id,owner?300:20);
 if(action==="mien")return json({review:avisMien((await db(env,"app_reviews?select=*&user_id=eq."+uid))?.[0])},200,env);
 if(action==="retire"){await db(env,"app_reviews?user_id=eq."+uid,{method:"DELETE"});return json({review:null},200,env);}
 if(action==="envoie"){
  if(owner)throw new PublicError("Tu ne peux pas noter ta propre application.",403);
  const data=await readJson(request),message=typeof data.message==="string"?data.message.trim():"",name=typeof data.firstName==="string"?data.firstName.trim():"";
  if(!Number.isInteger(data.rating)||data.rating<1||data.rating>5)throw new PublicError("Choisis une note de 1 à 5 étoiles.");
  if(message.length>AVIS_MAX)throw new PublicError("Ton avis est trop long.");
  // Un prénom seul : ni nom de famille, ni pseudo avec des chiffres. Beaucoup d'élèves sont mineurs.
  if(name&&!/^\p{L}[\p{L}'’-]{0,19}$/u.test(name))throw new PublicError("Écris seulement ton prénom, ou laisse la case vide.");
  if(/https?:|www\.|\S@\S|(?:\d[\s.-]?){9,}/i.test(message))throw new PublicError("Retire les liens, les adresses e-mail et les numéros de téléphone de ton avis.");
  const now=new Date().toISOString();
  const row=(await db(env,"app_reviews?on_conflict=user_id",{method:"POST",body:JSON.stringify({user_id:user.id,rating:data.rating,message,first_name:name,status:"pending",reason:null,reply:null,updated_at:now})}))?.[0];
  await notifyReport(env,"avis "+data.rating+"/5",(message||"(sans texte)")+"\n\nÀ relire dans MathEvo, page Avis.");
  return json({review:avisMien(row)},200,env);
 }
 if(!owner)throw new PublicError("Réservé au propriétaire de l'application.",403);
 if(action==="relecture"){
  const rows=await db(env,"app_reviews?select=id,rating,message,first_name,status,reason,reply,updated_at&order=updated_at.desc&limit=200")||[];
  return json({reviews:rows.map(r=>({id:r.id,...avisMien(r),version:r.updated_at})),reasons:AVIS_MOTIFS},200,env);
 }
 if(action==="decide"){
  const data=await readJson(request);
  if(!UUID.test(String(data.id||""))||!["published","refused"].includes(data.status))throw new PublicError("Décision invalide.");
  if(data.status==="refused"&&!Object.hasOwn(AVIS_MOTIFS,data.reason))throw new PublicError("Choisis un motif de refus.");
  // « version » : si l'élève a modifié son avis entre-temps, on ne publie pas un texte qui n'a pas été relu.
  const rows=await db(env,"app_reviews?id=eq."+data.id+"&updated_at=eq."+encodeURIComponent(String(data.version||"")),{method:"PATCH",body:JSON.stringify({status:data.status,reason:data.status==="refused"?data.reason:null,reply:clip(data.reply,AVIS_MAX)||null})});
  if(!rows?.length)throw new PublicError("Cet avis vient d'être modifié ou retiré. Recharge la page.",409);
  return json({ok:true},200,env);
 }
 return json({error:"Route inconnue."},404,env);
}
// ===== Coaching (Coach et Élite) et suivi des parents =====
// Ce que chaque palier permet, par mois civil. Les valeurs sont reprises telles quelles dans l'application.
const COACH_RULES={
 question:{min:"coach",limit:{coach:5,elite:15},max:8000,label:"questions"},
 bilan:{min:"elite",limit:{elite:1},max:8000,label:"bilans"},
 copie:{min:"elite",limit:{elite:1},max:1500000,label:"copies"},
 garantie:{min:"elite",limit:{elite:1},max:8000,label:"demandes de garantie",open:true}
};
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const monthStart=()=>{const d=new Date();return new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1)).toISOString();};
const httpsUrl=v=>{try{const u=new URL(String(v||""));return u.protocol==="https:"?u.toString():"";}catch{return "";}};
const clip=(v,n)=>String(v??"").trim().slice(0,n);
async function readJsonMax(request,max){
 const text=await readText(request,max);
 try{const data=JSON.parse(text);return data&&typeof data==="object"?data:{};}catch{return {};}
}
async function tierOf(env,userId){
 if(isOwner(env,userId))return "elite";
 const row=await subscriptionRow(env,userId);
 return entitled(env,row)?tierOfPrice(env,row.price_id):null;
}
// Écrire aux parents demande un domaine vérifié chez Resend : l'expéditeur de test n'atteint que le propriétaire du compte.
const mailParents=env=>!!(env.RESEND_API_KEY&&env.MAIL_FROM);
// E-mails facultatifs (Resend) : un échec n'interrompt jamais l'action de l'élève.
async function sendMail(env,to,subject,text){
 if(!env.RESEND_API_KEY||!to)return false;
 try{
  const r=await fetch("https://api.resend.com/emails",{method:"POST",signal:AbortSignal.timeout(5000),headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:env.MAIL_FROM||"MathEvo <onboarding@resend.dev>",to:[to],subject,text})});
  return r.ok;
 }catch(e){console.error("E-mail impossible :",e);return false;}
}
// Résumé de progression transmis par l'élève : chaque champ est borné, rien d'autre n'est conservé.
const JOUR=/^\d{4}-\d{2}-\d{2}$/;
const jour=v=>JOUR.test(String(v||""))&&!Number.isNaN(Date.parse(v))?String(v):"";
// Lundi de la semaine en cours (heure universelle).
const lundi=()=>{const d=new Date();return new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()-(d.getUTCDay()+6)%7)).toISOString().slice(0,10);};
// « avant » : le résumé précédent, dont seule l'évolution des notions acquises (un point par semaine) est reprise.
function cleanSnapshot(raw,avant){
 const s=raw&&typeof raw==="object"?raw:{};
 const num=(v,max=100000)=>Number.isFinite(Number(v))?Math.max(0,Math.min(max,Math.round(Number(v)))):0;
 const list=(v,n,len)=>Array.isArray(v)?v.slice(0,n).map(x=>clip(x,len)).filter(Boolean):[];
 return{
  firstName:clip(s.firstName,40),level:clip(s.level,30),streak:num(s.streak,3650),sessions:num(s.sessions),solvedTotal:num(s.solvedTotal),solvedWeek:num(s.solvedWeek,5000),
  masteryPct:num(s.masteryPct,100),planPct:s.planPct==null?null:num(s.planPct,100),goalDate:jour(s.goalDate),
  strong:list(s.strong,6,60),fragile:list(s.fragile,6,60),
  bacs:Array.isArray(s.bacs)?s.bacs.slice(0,4).map(b=>({title:clip(b?.title,80),score:Math.max(0,Math.min(20,Math.round(Number(b?.score)*10)/10||0)),date:clip(b?.date,10)})):[],
  ...suivi(s,avant,num,list),
  generatedAt:new Date().toISOString()
 };
}
// Ce que la mini app des parents affiche en plus (25 déc. 2026) : régularité, notions acquises et en difficulté, prochain contrôle.
function suivi(s,avant,num,list){
 const acquired=s.acquired==null?null:num(s.acquired,300),semaine=lundi();
 const passe=(Array.isArray(avant?.history)?avant.history:[]).filter(p=>p&&jour(p.s)&&p.s<semaine&&Number.isFinite(p.a)).map(p=>({s:p.s,a:p.a}));
 return{
  days:list(s.days,7,10).filter(jour),lastDay:jour(s.lastDay),
  weeks:Array.isArray(s.weeks)?s.weeks.slice(-8).filter(w=>jour(w?.s)).map(w=>({s:w.s,j:num(w.j,7),n:num(w.n,5000)})):[],
  blocked:s.blocked==null?null:num(s.blocked,6),acquired,chapters:s.chapters==null?null:num(s.chapters,300),
  goalTopics:list(s.goalTopics,5,60),goalKind:["controle","examen"].includes(s.goalKind)?s.goalKind:"",
  history:acquired===null?passe.slice(-12):[...passe,{s:semaine,a:acquired}].slice(-12)
 };
}
// Le jeton est placé après « # » : le navigateur ne l'envoie ni au site, ni aux services qui préparent l'aperçu d'un lien.
const parentLink=(env,token)=>new URL(env.APP_URL).origin+"/parents/#t="+token;
function parentMailText(link,snap,note){
 const name=snap?.firstName||"votre enfant";
 const lines=["Bonjour,","","Voici le point MathEvo de "+name+" :"];
 if(snap){
  lines.push("- Questions et exercices travaillés en 7 jours : "+snap.solvedWeek);
  if(snap.days?.length)lines.push("- Jours de travail sur les 7 derniers : "+snap.days.length);
  if(snap.chapters)lines.push("- Notions acquises : "+snap.acquired+" sur "+snap.chapters);else lines.push("- Notions du niveau acquises : "+snap.masteryPct+" %");
  if(snap.planPct!=null)lines.push("- Plan de travail réalisé : "+snap.planPct+" %");
  if(snap.fragile?.length)lines.push("- À consolider : "+snap.fragile.join(", "));
 }
 if(note)lines.push("","Le mot de Fabien : "+note);
 lines.push("","Le détail, sans mot de passe : "+link,"","Ce lien est secret : "+name+" peut le désactiver à tout moment depuis MathEvo.");
 return lines.join("\n");
}
async function parentSummary(request,env,url){
 const ip=request.headers.get("CF-Connecting-IP")||"inconnue";
 rateLimit("parent:"+ip,60);
 const token=url.searchParams.get("t")||"";
 if(!/^[0-9a-f]{48}$/.test(token))throw new PublicError("Lien invalide ou désactivé.",404);
 const row=(await db(env,"parent_links?select=user_id,snapshot,snapshot_at&token=eq."+token))?.[0];
 if(!row||!row.snapshot)throw new PublicError("Lien invalide ou désactivé, ou aucun résumé n'a encore été envoyé.",404);
 // Le lien vit avec l'abonnement : sans Coach ni Élite, plus rien n'est montré, mais le lien n'est pas perdu.
 const tier=await tierOf(env,row.user_id);
 if(!atLeast(tier,"coach"))throw new PublicError("Le suivi est en pause : il fait partie de MathEvo Coach et Élite.",403);
 const notes=await db(env,"coach_threads?select=reply_payload,replied_at&kind=eq.bilan&status=eq.done&order=replied_at.desc&limit=5&user_id=eq."+encodeURIComponent(row.user_id));
 const note=(notes||[]).find(n=>n.reply_payload?.parentNote);
 return json({snapshot:row.snapshot,snapshotAt:row.snapshot_at,tier,coachNote:note?{text:clip(note.reply_payload.parentNote,1200),at:note.replied_at}:null},200,env);
}
// Envoi hebdomadaire aux parents qui l'ont demandé (déclencheur cron de Cloudflare, voir backend/README.md).
async function weeklyParentEmails(env){
 if(!mailParents(env))return;
 const since=new Date(Date.now()-6*86400000).toISOString();
 const rows=await db(env,"parent_links?select=user_id,token,parent_email,snapshot,last_sent_at&weekly=eq.true&parent_email=not.is.null&limit=200");
 for(const row of rows||[]){
  if(!row.snapshot||(row.last_sent_at&&row.last_sent_at>since))continue;
  if(!atLeast(await tierOf(env,row.user_id),"coach"))continue;
  const link=parentLink(env,row.token);
  if(await sendMail(env,row.parent_email,"MathEvo : le point de la semaine",parentMailText(link,row.snapshot,null)))
   await db(env,"parent_links?user_id=eq."+encodeURIComponent(row.user_id),{method:"PATCH",body:JSON.stringify({last_sent_at:new Date().toISOString()})});
 }
}
async function coachRoutes(request,env,url){
 const user=await userFromRequest(request,env);
 rateLimit("coach:"+user.id,60);
 const path=url.pathname,uid=encodeURIComponent(user.id);
 const tier=await tierOf(env,user.id);
 const owner=isOwner(env,user.id);
 // ---- état complet de l'espace coaching ----
 if(path==="/api/coach/state"){
  if(!tier)return json({tier:null,threads:[],live:[],usage:{},limits:{}},200,env);
  const since=monthStart();
  const threads=await db(env,"coach_threads?select=id,kind,title,payload,status,reply,reply_payload,created_at,replied_at&order=created_at.desc&limit=60&user_id=eq."+uid);
  const usage={};
  for(const kind of Object.keys(COACH_RULES))usage[kind]=(threads||[]).filter(t=>t.kind===kind&&(COACH_RULES[kind].open?t.status==="open":t.created_at>=since)).length;
  const limits={};for(const [kind,rule] of Object.entries(COACH_RULES))limits[kind]=rule.limit[tier]||0;
  // Les photos d'une copie ne repartent pas vers l'élève : seul leur nombre est indiqué.
  const light=(threads||[]).map(t=>({...t,payload:t.kind==="copie"?{...t.payload,photos:undefined,photoCount:(t.payload?.photos||[]).length}:t.payload}));
  const from=new Date(Date.now()-60*86400000).toISOString();
  const sessions=await db(env,"coach_live_sessions?select=*&order=starts_at.asc&starts_at=gte."+encodeURIComponent(from));
  const regs=new Set((await db(env,"coach_live_registrations?select=session_id&user_id=eq."+uid)||[]).map(r=>r.session_id));
  const now=Date.now();
  const live=(sessions||[]).map(s=>{
   const dur=Number(s.duration_min)||60,start=Date.parse(s.starts_at),end=start+dur*60000,registered=regs.has(s.id);
   const joinable=atLeast(tier,"elite")&&registered&&now>=start-30*60000&&now<=end+60*60000;
   return{id:s.id,title:s.title,description:s.description,startsAt:s.starts_at,durationMin:dur,level:s.level,registered,
    joinUrl:joinable?s.join_url:null,replayUrl:atLeast(tier,"coach")&&now>end?s.replay_url:null,live:atLeast(tier,"elite")};
  });
  return json({tier,owner,threads:light,live,usage,limits},200,env);
 }
 // ---- création d'un fil ----
 if(path==="/api/coach/thread"){
  const body=await readJsonMax(request,1600000);
  const rule=COACH_RULES[body.kind];
  if(!rule)throw new PublicError("Demande inconnue.");
  if(!tier||!atLeast(tier,rule.min))throw new PublicError("Ce service n'est pas inclus dans ton abonnement.",403);
  const title=clip(body.title,120);
  if(title.length<3)throw new PublicError("Donne un titre à ta demande.");
  const payload=body.payload&&typeof body.payload==="object"?body.payload:{};
  if(JSON.stringify(payload).length>rule.max)throw new PublicError("Demande trop volumineuse.",413);
  const limit=rule.limit[tier]||0;
  const existing=await db(env,"coach_threads?select=id,created_at,status&kind=eq."+body.kind+"&user_id=eq."+uid+(rule.open?"&status=eq.open":"&created_at=gte."+encodeURIComponent(monthStart())));
  if(!owner&&(existing||[]).length>=limit)throw new PublicError(rule.open?"Une demande est déjà en cours d'examen.":"Tu as utilisé tes "+limit+" "+rule.label+" de ce mois-ci. Le compteur repart le 1er du mois.",429);
  const row=(await db(env,"coach_threads",{method:"POST",body:JSON.stringify({user_id:user.id,user_email:user.email,kind:body.kind,title,payload})}))?.[0];
  await notifyReport(env,"coaching : "+body.kind,title+"\n\n"+clip(JSON.stringify({...payload,photos:undefined}),1500));
  return json({ok:true,id:row?.id},200,env);
 }
 // ---- inscription à une séance en direct ----
 if(path==="/api/coach/live/register"){
  if(!atLeast(tier,"elite"))throw new PublicError("Les séances en direct sont réservées à MathEvo Élite.",403);
  const body=await readJson(request);
  if(!UUID.test(String(body.sessionId||"")))throw new PublicError("Séance inconnue.");
  const s=(await db(env,"coach_live_sessions?select=id,starts_at&id=eq."+body.sessionId))?.[0];
  if(!s||Date.parse(s.starts_at)<Date.now())throw new PublicError("Cette séance n'est plus ouverte à l'inscription.");
  if(body.cancel===true)await db(env,"coach_live_registrations?session_id=eq."+body.sessionId+"&user_id=eq."+uid,{method:"DELETE"});
  else await db(env,"coach_live_registrations?on_conflict=session_id,user_id",{method:"POST",body:JSON.stringify({session_id:body.sessionId,user_id:user.id})});
  return json({ok:true},200,env);
 }
 // ---- lien pour les parents ----
 if(path==="/api/parent/link"){
  const body=await readJson(request),action=body.action||"status";
  // Voir ou couper son lien reste possible après la fin de l'abonnement ; tout le reste demande Coach ou Élite.
  if(!atLeast(tier,"coach")&&!["status","revoke"].includes(action))throw new PublicError("Le suivi parents est inclus dans MathEvo Coach et Élite.",403);
  const current=(await db(env,"parent_links?select=token,parent_email,weekly,snapshot,snapshot_at,last_sent_at&user_id=eq."+uid))?.[0];
  const view=row=>row?{exists:true,token:row.token,email:row.parent_email||"",weekly:!!row.weekly,snapshotAt:row.snapshot_at,lastSentAt:row.last_sent_at}:{exists:false};
  if(action==="status")return json(view(current),200,env);
  if(action==="revoke"){await db(env,"parent_links?user_id=eq."+uid,{method:"DELETE"});return json({exists:false},200,env);}
  // Une mise à jour automatique ne recrée jamais un lien que l'élève a coupé.
  if(action!=="create"&&!current)return json({exists:false},200,env);
  const patch={};
  if(body.snapshot)Object.assign(patch,{snapshot:cleanSnapshot(body.snapshot,current?.snapshot),snapshot_at:new Date().toISOString()});
  if(typeof body.email==="string"){const e=body.email.trim();if(e&&!/^\S+@\S+\.\S+$/.test(e))throw new PublicError("Adresse e-mail du parent invalide.");patch.parent_email=e||null;}
  if(typeof body.weekly==="boolean")patch.weekly=body.weekly;
  if(action==="create"){
   const bytes=crypto.getRandomValues(new Uint8Array(24)),token=[...bytes].map(b=>b.toString(16).padStart(2,"0")).join("");
   const row=(await db(env,"parent_links?on_conflict=user_id",{method:"POST",body:JSON.stringify({user_id:user.id,token,weekly:false,...patch})}))?.[0];
   return json(view(row),200,env);
  }
  if(Object.keys(patch).length){const row=(await db(env,"parent_links?user_id=eq."+uid,{method:"PATCH",body:JSON.stringify(patch)}))?.[0];return json(view(row||current),200,env);}
  return json(view(current),200,env);
 }
 if(path==="/api/parent/send"){
  if(!atLeast(tier,"coach"))throw new PublicError("Le suivi parents est inclus dans MathEvo Coach et Élite.",403);
  rateLimit("parent-send:"+user.id,3);
  const row=(await db(env,"parent_links?select=token,parent_email,snapshot&user_id=eq."+uid))?.[0];
  if(!row?.parent_email)throw new PublicError("Indique d'abord l'adresse e-mail d'un parent.");
  if(!mailParents(env))throw new PublicError("L'envoi d'e-mails n'est pas encore activé. Copie le lien et envoie-le toi-même.",503);
  const notes=await db(env,"coach_threads?select=reply_payload&kind=eq.bilan&status=eq.done&order=replied_at.desc&limit=5&user_id=eq."+uid);
  const note=(notes||[]).find(n=>n.reply_payload?.parentNote)?.reply_payload.parentNote;
  const ok=await sendMail(env,row.parent_email,"MathEvo : le point de "+(row.snapshot?.firstName||"ton enfant"),parentMailText(parentLink(env,row.token),row.snapshot,note));
  if(!ok)throw new PublicError("L'e-mail n'a pas pu être envoyé.",502);
  await db(env,"parent_links?user_id=eq."+uid,{method:"PATCH",body:JSON.stringify({last_sent_at:new Date().toISOString()})});
  return json({ok:true},200,env);
 }
 // ---- espace propriétaire (Fabien) ----
 if(path.startsWith("/api/coach/admin/")){
  if(!owner)throw new PublicError("Réservé au propriétaire.",403);
  if(path==="/api/coach/admin/list"){
   const threads=await db(env,"coach_threads?select=*&status=eq.open&order=created_at.asc&limit=40");
   const sessions=await db(env,"coach_live_sessions?select=*&order=starts_at.desc&limit=20");
   return json({threads,sessions},200,env);
  }
  if(path==="/api/coach/admin/reply"){
   const body=await readJson(request);
   if(!UUID.test(String(body.id||"")))throw new PublicError("Fil inconnu.");
   const reply=clip(body.reply,4000);
   if(reply.length<2)throw new PublicError("Écris une réponse.");
   const rp=body.replyPayload&&typeof body.replyPayload==="object"?body.replyPayload:{};
   if(JSON.stringify(rp).length>4000)throw new PublicError("Réponse trop longue.");
   const row=(await db(env,"coach_threads?id=eq."+body.id,{method:"PATCH",body:JSON.stringify({status:"done",reply,reply_payload:rp,replied_at:new Date().toISOString()})}))?.[0];
   if(!row)throw new PublicError("Fil introuvable.",404);
   await sendMail(env,row.user_email,"MathEvo : Fabien t'a répondu","Ta demande « "+row.title+" » a une réponse. Ouvre MathEvo, rubrique Coaching, pour la lire.");
   return json({ok:true},200,env);
  }
  if(path==="/api/coach/admin/live"){
   const body=await readJson(request);
   if(body.action==="delete"){if(!UUID.test(String(body.id||"")))throw new PublicError("Séance inconnue.");await db(env,"coach_live_sessions?id=eq."+body.id,{method:"DELETE"});return json({ok:true},200,env);}
   const fields={title:clip(body.title,120),description:clip(body.description,600)||null,level:clip(body.level,30)||null,join_url:httpsUrl(body.joinUrl)||null,replay_url:httpsUrl(body.replayUrl)||null};
   if(Number.isFinite(Date.parse(body.startsAt)))fields.starts_at=new Date(body.startsAt).toISOString();
   if(Number.isFinite(Number(body.durationMin)))fields.duration_min=Math.max(10,Math.min(240,Math.round(Number(body.durationMin))));
   if(body.action==="update"){
    if(!UUID.test(String(body.id||"")))throw new PublicError("Séance inconnue.");
    for(const k of Object.keys(fields))if(fields[k]===null||fields[k]===""||fields[k]===undefined)delete fields[k];
    await db(env,"coach_live_sessions?id=eq."+body.id,{method:"PATCH",body:JSON.stringify(fields)});
    return json({ok:true},200,env);
   }
   if(!fields.title||!fields.starts_at)throw new PublicError("Un titre et une date sont nécessaires.");
   await db(env,"coach_live_sessions",{method:"POST",body:JSON.stringify(fields)});
   return json({ok:true},200,env);
  }
 }
 return json({error:"Route inconnue."},404,env);
}

export default {
 async scheduled(event,env,ctx){ctx.waitUntil(weeklyParentEmails(env));},
 async fetch(request,env){
  if(request.method==="OPTIONS")return new Response(null,{headers:cors(env)});
  const url=new URL(request.url);
  try{
   if(url.pathname==="/api/stripe-webhook"&&request.method==="POST"){
    const body=await readText(request,MAX_WEBHOOK_BODY);
    if(!await verifyStripe(request,env.STRIPE_WEBHOOK_SECRET,body))return json({error:"Signature webhook invalide."},400,env);
    const event=JSON.parse(body),obj=event.data.object;
    if(["checkout.session.completed","customer.subscription.created","customer.subscription.updated","customer.subscription.deleted","customer.subscription.paused","customer.subscription.resumed"].includes(event.type)){
      const userId=obj.client_reference_id||obj.metadata?.supabase_user_id;
      const subscriptionId=event.type==="checkout.session.completed"?obj.subscription:obj.id;
      // En cas d'échec, la réponse d'erreur fait renvoyer l'évènement par Stripe : rien n'est supposé actif.
      if(userId&&subscriptionId)await syncSubscription(env,userId,subscriptionId,obj.customer,["checkout.session.completed","customer.subscription.created"].includes(event.type));
    }
    return json({received:true},200,env);
   }
   // Offres en cours, sans donnée personnelle : l'application n'annonce l'essai que si ce serveur l'applique.
   if(url.pathname==="/api/offers"&&request.method==="GET"){
    const founders={};
    for(const tier of Object.keys(FOUNDER_COUPONS))founders[tier]=testBlocked(env)?null:await founderLeft(env,tier);
    return json({trialDays:testBlocked(env)||!env[PLANS[TRIAL_PLAN]]?0:TRIAL_DAYS,founders,founderPlaces:FOUNDER_PLACES,plans:Object.keys(PLANS).filter(plan=>env[PLANS[plan]]),parents:{version:2,mail:mailParents(env)}},200,env);
   }
   if(url.pathname==="/api/avis"&&request.method==="GET")return await avisPublies(request,env);
   if(url.pathname.startsWith("/api/avis/")&&request.method==="POST")return await avisRoutes(request,env,url);
   if(url.pathname==="/api/parent/summary"&&request.method==="GET")return await parentSummary(request,env,url);
   if(url.pathname==="/api/checkout"&&request.method==="POST"){
    const user=await userFromRequest(request,env);
    rateLimit("checkout:"+user.id,5);
    if(testBlocked(env))throw new PublicError("L'abonnement n'est pas encore ouvert.",503);
    const payload=await readJson(request);
    // Une ancienne page ouverte envoie « monthly », « annual » ou « coach_monthly » : on ne choisit jamais un engagement à sa place.
    if(!Object.hasOwn(PLANS,payload.plan))throw new PublicError("Formule invalide. Recharge la page pour voir les formules.");
    const plan=payload.plan,priceId=env[PLANS[plan]];
    if(!priceId)throw new PublicError("Cette formule n'est pas encore disponible.",503);
    const rows=await db(env,"user_subscriptions?select=stripe_customer_id,stripe_subscription_id,status&user_id=eq."+encodeURIComponent(user.id));
    let existing=rows?.[0],stale="";
    // Ligne héritée de l'autre mode Stripe : elle ne doit pas bloquer l'achat.
    if(existing?.stripe_customer_id&&!await customerExists(env,existing.stripe_customer_id)){stale="-"+existing.stripe_customer_id;existing=null;}
    const alreadyOpen=()=>json({error:"Un abonnement existe déjà sur ce compte. Utilise « Gérer mon abonnement » pour le modifier ou régler un paiement."},409,env);
    if(existing&&OPEN_STATUSES.includes(existing.status))return alreadyOpen();
    // L'engagement n'est vendu que si le portail sans résiliation est disponible.
    if(isCommitted(plan))await committedPortal(env);
    let customer=existing?.stripe_customer_id;
    if(!customer){const c=await stripe(env,"customers",{email:user.email,"metadata[supabase_user_id]":user.id},"mathevo-customer-"+user.id+stale);customer=c.id;}
    // La base n'est écrite qu'à l'arrivée du webhook : Stripe fait foi pour un paiement qui vient d'avoir lieu.
    const subscriptions=await stripeList(env,"subscriptions",{customer,status:"all",limit:"20"});
    if(subscriptions.some(sub=>OPEN_STATUSES.includes(sub.status)))return alreadyOpen();
    const wantsTrial=payload.trial===true&&plan===TRIAL_PLAN;
    const trial=wantsTrial&&!subscriptions.length&&!existing?.stripe_subscription_id;
    // Jamais de débit immédiat à la place d'un essai demandé.
    if(wantsTrial&&!trial)return json({error:"L'essai gratuit est réservé à un premier abonnement. Choisis une formule pour t'abonner."},409,env);
    // Une seule page de paiement ouverte : la même formule est réutilisée, une autre est expirée.
    const openSessions=await stripeList(env,"checkout/sessions",{customer,status:"open",limit:"20"});
    const reusable=openSessions.find(session=>session.metadata?.plan===plan&&(session.metadata?.trial==="1")===trial&&session.url);
    if(reusable)return json({url:reusable.url,trialDays:trial?TRIAL_DAYS:0},200,env);
    for(const session of openSessions)await stripe(env,"checkout/sessions/"+encodeURIComponent(session.id)+"/expire",{});
    // La clé change après une expiration : sinon, revenir à une formule rendrait la page expirée.
    const key="mathevo-checkout-"+user.id+"-"+plan+"-"+Math.floor(Date.now()/600000)+(openSessions[0]?"-"+openSessions[0].id:"")+(trial?"-essai":"");
    // Offre de lancement : le coupon du palier est appliqué tant qu'il reste des places (Stripe refuse au-delà de 10).
    const couponLeft=await founderLeft(env,tierOfPlan(plan));
    const discount=couponLeft?{"discounts[0][coupon]":env[FOUNDER_COUPONS[tierOfPlan(plan)]],"metadata[founder]":"1"}:{};
    const s=await stripe(env,"checkout/sessions",{mode:"subscription",customer,...discount, "line_items[0][price]":priceId,"line_items[0][quantity]":"1",success_url:withQuery(env.APP_URL,"payment","success"),cancel_url:withQuery(env.APP_URL,"payment","cancelled"),client_reference_id:user.id,"metadata[supabase_user_id]":user.id,"metadata[plan]":plan,"subscription_data[metadata][supabase_user_id]":user.id,...(trial?{"metadata[trial]":"1","subscription_data[trial_period_days]":String(TRIAL_DAYS),"custom_text[submit][message]":"7 jours gratuits, puis 16,99 € par mois. Résilie depuis MathEvo avant la fin de l'essai pour ne rien payer."}:isCommitted(plan)?{"custom_text[submit][message]":"Engagement de 12 mois : "+COMMITTED_PRICE[tierOfPlan(plan)]+" € par mois, sans résiliation possible avant la fin."}:isOneYear(plan)?{"custom_text[submit][message]":"Un an d'accès, sans reconduction."}:{})},key);
    return json({url:s.url,trialDays:trial?TRIAL_DAYS:0},200,env);
   }
   if(url.pathname==="/api/subscription"&&request.method==="POST"){
    const user=await userFromRequest(request,env);
    const row=await subscriptionRow(env,user.id);
    const owner=isOwner(env,user.id);
    const active=owner||entitled(env,row);
    return json({active,tier:owner?"elite":active?tierOfPrice(env,row?.price_id):null,owner,status:owner?"active":row?.status||"inactive",currentPeriodEnd:row?.current_period_end||null,manageable:!!row?.stripe_customer_id,trialEligible:!row?.stripe_subscription_id},200,env);
   }
   if(url.pathname==="/api/ai-entitlement"&&request.method==="POST"){
    const user=await userFromRequest(request,env);
    return json({active:isOwner(env,user.id)||entitled(env,await subscriptionRow(env,user.id))},200,env);
   }
   if(url.pathname==="/api/portal"&&request.method==="POST"){
    const user=await userFromRequest(request,env);
    rateLimit("portal:"+user.id,10);
    const rows=await db(env,"user_subscriptions?select=stripe_customer_id,stripe_subscription_id,status,price_id&user_id=eq."+encodeURIComponent(user.id));
    const row=rows?.[0],customer=row?.stripe_customer_id;
    if(!customer||!await customerExists(env,customer))throw new PublicError("Aucun abonnement Stripe associé à ce compte.",404);
    const base={customer,return_url:env.APP_URL},subscriptionId=row.stripe_subscription_id;
    const wantsCancel=(await readJson(request)).flow==="cancel"&&!!subscriptionId;
    // En cas de doute sur l'engagement (lecture impossible), la requête échoue au lieu d'ouvrir la résiliation.
    const committed=!!subscriptionId&&OPEN_STATUSES.includes(row.status)&&isCommitted(planOfPrice(env,row.price_id))&&underCommitment(env,await readSubscription(env,subscriptionId));
    if(committed){
     if(wantsCancel)throw new PublicError("Engagement en cours : la résiliation sera possible après les 12 premiers mois. Écris-nous en cas de motif légitime.",409);
     base.configuration=await committedPortal(env);
    }
    let p;
    // Abonnement lu côté serveur : le navigateur ne choisit jamais lequel résilier.
    if(wantsCancel)p=await stripe(env,"billing_portal/sessions",{...base,"flow_data[type]":"subscription_cancel","flow_data[subscription_cancel][subscription]":subscriptionId})
      // Déjà résilié en fin de période, par exemple : on ouvre alors le portail normal.
      .catch(error=>{console.error(error);return null;});
    p=p||await stripe(env,"billing_portal/sessions",base);
    return json({url:p.url},200,env);
   }
   // Suppression du compte demandée par son propriétaire (exigée par les boutiques d'applications).
   if(url.pathname==="/api/account/delete"&&request.method==="POST"){
    const user=await userFromRequest(request,env);
    rateLimit("delete:"+user.id,3);
    if((await readJson(request)).confirm!=="SUPPRIMER")throw new PublicError("Confirmation manquante.");
    const id=encodeURIComponent(user.id);
    const row=(await db(env,"user_subscriptions?select=stripe_subscription_id,status&user_id=eq."+id))?.[0];
    if(row?.stripe_subscription_id&&OPEN_STATUSES.includes(row.status)){
     const sub=await readSubscription(env,row.stripe_subscription_id);
     // On ne supprime jamais un compte qui continuerait d'être débité.
     if(OPEN_STATUSES.includes(sub.status)){
      if(!sub.cancel_at_period_end||underCommitment(env,sub))throw new PublicError("Un abonnement est en cours. Résilie-le d'abord avec « Gérer mon abonnement », ou écris-nous si tu as un engagement.",409);
      const r=await fetch("https://api.stripe.com/v1/subscriptions/"+encodeURIComponent(row.stripe_subscription_id),{method:"DELETE",headers:{Authorization:"Bearer "+env.STRIPE_SECRET_KEY}});
      if(!r.ok)throw new Error("Arrêt de l'abonnement impossible (HTTP "+r.status+").");
     }
    }
    for(const table of ["beta_feedback","ai_message_usage","coach_threads","coach_live_registrations","parent_links","user_progress","user_subscriptions"])await db(env,table+"?user_id=eq."+id,{method:"DELETE"});
    const gone=await fetch(env.SUPABASE_URL+"/auth/v1/admin/users/"+id,{method:"DELETE",headers:{apikey:env.SUPABASE_SERVICE_ROLE_KEY,Authorization:"Bearer "+env.SUPABASE_SERVICE_ROLE_KEY}});
    if(!gone.ok)throw new Error("Suppression du compte impossible (HTTP "+gone.status+").");
    return json({deleted:true},200,env);
   }
   if(url.pathname==="/api/feedback"&&request.method==="POST"){
    const user=await userFromRequest(request,env);
    rateLimit("feedback:"+user.id,5);
    const data=await readJson(request);
    if(!["bug","cours","exercice","visualisation","idee","autre"].includes(data.category)||typeof data.message!=="string"||data.message.trim().length<5||data.message.length>4000)throw new PublicError("Retour incomplet ou invalide.");
    await db(env,"beta_feedback",{method:"POST",body:JSON.stringify({user_id:user.id,category:data.category,rating:Math.min(5,Math.max(1,Number(data.rating)||3)),message:data.message.trim()})});
    await notifyReport(env,data.category,data.message.trim());
    return json({ok:true},200,env);
   }
   // Quota des messages gratuits du tuteur : routes réservées au serveur du tuteur.
   const quota=url.pathname.match(/^\/api\/ai-quota\/(reserve|release|status)$/);
   if(quota&&request.method==="POST"){
    if(!env.TUTOR_INTERNAL_SECRET||!sameText(request.headers.get("X-Tutor-Internal-Secret")||"",env.TUTOR_INTERNAL_SECRET))return json({error:"Accès interne refusé."},403,env);
    const userId=(await readJson(request)).user_id;
    if(typeof userId!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId))return json({error:"Identifiant utilisateur invalide."},400,env);
    if(quota[1]==="status"){
     const used=Number((await db(env,"ai_message_usage?select=messages_used&user_id=eq."+encodeURIComponent(userId)))?.[0]?.messages_used??0);
     return json({ok:true,messagesUsed:used,remaining:Math.max(0,FREE_MESSAGES-used),allowed:used<FREE_MESSAGES},200,env);
    }
    const count=await db(env,"rpc/"+(quota[1]==="reserve"?"reserve_ai_message":"release_ai_message"),{method:"POST",body:JSON.stringify({p_user_id:userId})});
    if(quota[1]==="release")return json({ok:true},200,env);
    return json({allowed:Number.isInteger(count),messagesUsed:count,remaining:Number.isInteger(count)?Math.max(0,FREE_MESSAGES-count):0},200,env);
   }
   if(url.pathname.startsWith("/api/coach/")||url.pathname.startsWith("/api/parent/"))return await coachRoutes(request,env,url);
   return json({error:"Route inconnue."},404,env);
  }catch(e){
   if(e instanceof PublicError)return json({error:e.message},e.status,env);
   console.error(e);
   return json({error:"Le service a rencontré une erreur. Réessaie plus tard."},500,env);
  }
 }
};