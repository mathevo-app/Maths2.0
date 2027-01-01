(() => {
"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const DEMO_TUTOR = new URLSearchParams(window.location.search).get("demoTutor")==="1";
const KEY="maths4_studio_v1";
// Version distribuée par l'App Store (dossier mobile/) : sans achat ni fonction d'IA.
const STORE_BUILD=window.MATHEVO_STORE_BUILD===true;
const showPremium=()=>window.MATHS2_CONFIG?.salesEnabled===false?go("premium"):$("#accountOpen")?.click();
const ADAPT=window.MathEvoAdapter,ADAPT_UI=window.MathEvoAdaptiveUI,PROOF=window.MathEvoProof;
const {esc,mathText,typeset,typesetExercise,richText,lessonText,proofMarkup,exerciseRichText}=window.MathEvoRender;
const blank=()=>({mastered:[],solved:[],attempts:{},reviews:{},cardReviews:{},drafts:{},notes:{},proofReviews:[],proofPriorities:{},activeExam:null,activeColle:null,colleDraft:"",diagnostic:null,examDraft:"",sessions:0,reviewCount:0,lastDay:"",streak:0,colleCursor:0,adaptive:null,assist:{},training:{skills:{},days:{},best:{}},prefs:{aiLanguage:"auto"}});
const STORE=window.MathEvoStore;
const loaded=STORE.load(localStorage,blank);
let state=loaded.state;
let reviewQualityByTopic={};
let activeTopic=null,activeExercise=null,activeMode="tutor",chatHistory=[],chatImage=null,activeTutorContext=null,reviewQueue=[],reviewIndex=0,reviewFlipped=false,activeReviewMode=null,pendingExamCopyImage=null;
/* Photo destinée à MathEvo Proof : liée à un exercice précis, jamais partagée avec le tuteur. */
let proofAttachment=null;
const TUTOR=window.MathEvoTutor,TOOLS=window.MathEvoTutorTools,SKILLS=window.MathEvoSkills;
// Une génération de sujet qui a échoué reste liée à son texte : une autre question ne doit pas la réutiliser.
let pendingIsolated=null;
let tutorHintLevel=0,tutorWantsSolution=false,tutorOral=null,tutorOralPage=false;
/* Consignes ajoutées quand l'élève appelle le tuteur (voix.js) : la réponse sera lue à voix haute. */
const ORAL_PAGE_RULE="\nL’étudiant te MONTRE sa feuille manuscrite (image jointe) pendant qu’il parle. Lis la feuille ET écoute ce qu’il dit : évalue les deux ensemble, dis ce qui est juste, ce qui manque et la première erreur (en citant la ligne de la feuille), et signale un écart entre l’écrit et l’oral. Un passage illisible : demande-le lui, ne devine pas.";
const ORAL_SUBJECT_RULE="\nLe sujet de cette colle est dans le contexte (subject) : l’élève vient de le préparer. Suis-le dans l’ordre : question de cours, puis exercice, puis relance. Vouvoie-le comme un vrai colleur. Tu l’as déjà salué et invité à commencer par la question de cours : ne resalue pas. Laisse-le exposer, puis reprends ce qui manque avant de passer à la suite.";
const ORAL_RULES={aide:"\n\nAPPEL VOCAL : l'élève te parle et ta réponse sera lue par une voix. Réponds comme un professeur au téléphone : 2 à 4 phrases courtes et une seule question à la fin, sans titres, sans listes ni tableaux. Écris les formules entre $…$ : elles s'affichent aussi à l'écran. La reconnaissance vocale peut déformer les mots de maths : interprète-les, et fais préciser en cas de doute.",colle:"\n\nCOLLE ORALE : tu es le colleur et ta voix est lue à l'élève. S'il n'y a pas encore de sujet ni de chapitre, demande-le en une phrase. Ensuite pose une question de cours, puis un petit exercice, puis des relances, une seule question à la fois. Laisse l'élève chercher, corrige brièvement. Quand il dit avoir fini ou demande son bilan, donne une note sur 20 et deux axes de progrès. Réponses de 2 à 4 phrases courtes, sans titres ni listes, formules entre $…$. La reconnaissance vocale peut déformer les mots de maths : interprète-les."};
let storageWarned=0,typingTimer=null,syncDelay=null;
function persist(){
 clearTimeout(typingTimer);typingTimer=null;
 state.updatedAt=new Date().toISOString();
 const result=STORE.persist(localStorage,state);
 if(!result.ok){
  console.warn("Sauvegarde locale impossible",result.error);
  if(Date.now()-storageWarned>15000){storageWarned=Date.now();toast("Sauvegarde impossible : stockage saturé ou bloqué. Exporte tes données maintenant.");}
 }else{clearTimeout(syncDelay);syncDelay=setTimeout(()=>{window.Maths2Account?.scheduleSync?.();window.MathEvoSuivi?.avance?.();},300);} // avance : le suivi des parents suit la progression (suivi.js)
 return result.ok;
}
// Pendant la saisie, on regroupe les écritures ; elles sont forcées quand la page est masquée ou fermée.
function persistSoon(){clearTimeout(typingTimer);typingTimer=setTimeout(persist,400);}
function flushPending(){if(typingTimer)persist();}
const save=()=>{persist();renderDashboard();};
// Après un import, un autre onglet ou une restauration en ligne : on repart de ce qui est enregistré.
function reloadState(){
 clearTimeout(typingTimer);typingTimer=null;
 state=STORE.load(localStorage,blank).state;
 sanitizeImportedState();ensureAdaptive();
 const current=document.querySelector(".view.active")?.id.replace("view-","")||"home";
 activeExercise=null;activeTopic=null;
 renderDashboard();renderCourses();renderExercises();renderProgress();
 if(current==="exams")renderExamView();
 if(current==="colles")renderColleView();
}
const topic=id=>TOPICS.find(t=>t.id===id);
const LAB=window.MathEvoLabLoader({$,$$,esc,typeset,typesetPlain:typesetExercise,niveau:()=>myLevel(),chapitres:id=>TOPICS.filter(t=>LAB_BY_TOPIC[t.id]===id).map(t=>({id:t.id,title:t.title,level:t.level})),ouvreChapitre:id=>openThemePage(id,"course")});
const dueTopics=()=>TOPICS.filter(t=>state.reviews[t.id]&&state.reviews[t.id].due<=Date.now());
const adaptiveOn=()=>!!state.adaptive&&state.adaptive.enabled!==false;
const mastered=id=>adaptiveOn()?["proficient","secure"].includes(ADAPT.estimate(state.adaptive,id).level):state.attempts[id]?.independent>=2&&state.attempts[id]?.lastScore>=0.8;
const premiumNow=()=>window.Maths2Account?.isPremium===true;
function ensureAdaptive(){
 const moved=ADAPT.relabel(ADAPT.migrate(state,TOPICS,EXERCISES,diagnosticExercises(),Date.now()),EXERCISES);
 state.adaptive=moved.adaptive;
 // Les échéances des notions concernées sont recalculées à partir des tentatives déplacées.
 moved.affected.forEach(id=>{const review=ADAPT.reviewFor(state.adaptive,id);if(review)state.reviews[id]=review;else delete state.reviews[id];});
 const topicOfExercise=id=>EXERCISES.find(e=>e.id===id)?.topic;
 (state.proofReviews||[]).forEach(r=>{r.topic=topicOfExercise(r.exerciseId)||r.topic;});
 Object.entries(state.proofPriorities||{}).forEach(([key,p])=>{const target=topicOfExercise(p?.exerciseId);if(target&&target!==key){state.proofPriorities[target]=p;delete state.proofPriorities[key];}});
 state.assist=state.assist&&typeof state.assist==="object"?state.assist:{};
}
// Une sauvegarde importée est une donnée non fiable : les champs injectés dans le HTML sont contrôlés.
function sanitizeImportedState(){
 const image=state.activeExam?.subjectImage;
 if(image&&!/^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+\/=]+$/.test(image))delete state.activeExam.subjectImage;
 Object.values(state.attempts||{}).forEach(a=>{if(a){a.total=Number(a.total)||0;a.independent=Number(a.independent)||0;a.lastScore=Number(a.lastScore)||0;}});
 ["sessions","reviewCount","streak"].forEach(k=>{state[k]=Number(state[k])||0;});
 state.prefs={aiLanguage:window.MathEvoPrefs.CHOICES.language.includes(state.prefs?.aiLanguage)?state.prefs.aiLanguage:"auto"};
}
// Planification utilisée quand le profil adaptatif est désactivé, ou pour un ajout manuel.
function recordEvidence(input,options){
 if(!adaptiveOn()){
  const quality=input.score===0?1:input.score===1?3:2,previous=state.reviews[input.topic];
  if(quality===1||previous?.reviewedOn!==new Date().toDateString())scheduleReview(input.topic,quality,false,false);
  return false;
 }
 state.adaptive=ADAPT.addEvent(state.adaptive,input,TOPICS,options);
 const review=ADAPT.reviewFor(state.adaptive,input.topic);
 if(review)state.reviews[input.topic]=review;
 return true;
}
const assistFor=id=>{state.assist=state.assist||{};return state.assist[id]||{hints:0,solution:false,finishedFirst:false};};
function markAssisted(id,kind){
 if(!id)return;
 const a={...assistFor(id)};
 if(kind==="hint")a.hints++;else a.solution=true;
 state.assist[id]=a;persistStudyState();
}
// Accès offert à l'accueil guidé (onboarding.js) : enregistrer le niveau et ouvrir un exercice conseillé.
window.MathEvoApp=Object.freeze({
 setLevel:level=>{if(!ADAPT.LEARNER_LEVELS.includes(level))return;adaptiveContext().updateAdaptive({level});renderDashboard();},
 // Accès utilisés par la page d'accueil de 3ème (accueil.js).
 solved:()=>[...state.solved],
 openCourseTheme:(id,tab)=>openThemePage(id,tab||"course"),
 openCourses:()=>{resetCourses();go("courses");},
 openExercises:id=>{resetExercises();if(topic(id))exTopic=id;go("exercises");},
 exercises:id=>exercisesOf(id),
 labelOf:e=>isGeneric(e)?BIB.apercu(e.question):e.title,
 labo:id=>LAB_BY_TOPIC[id]||"",
 ouvreLabo:id=>LAB.openExperience(id,()=>go("visuals")),
 openExams:()=>{presetExams();go("exams");},
 openReview:mode=>{go("review");if(mode&&reviewTopics().length)startReviewMode(mode);},
 openExercise:id=>adaptiveContext().openExercise(id),
 // Accueil et entraînement infini (accueil.js, entrainement-page.js).
 level:()=>myLevel(),
 training:()=>trainingState(),
 recordTraining,
 save:()=>save(),
 // Petite note enregistrée sans redessiner l'accueil (page de cours lue).
 note:()=>persistSoon(),
 // Rappel de mémoire (fiche, démonstration) : il programme la prochaine révision, sans compter comme preuve de maîtrise.
 recall:(id,item,score)=>{if(!topic(id))return;recordEvidence({topic:id,itemId:item,score,source:"recall"});state.reviewCount++;if(score===1)countToday();persistSoon();},
 toast:text=>toast(text),
 trainingBest:(level,score)=>{const t=trainingState();if(score<=(t.best[level]||0))return false;t.best[level]=score;persist();return true;},
 program:level=>levelProgram(level),
 due:()=>dueTopics().length,
 // Objectifs du profil : ce sont aussi la date et les chapitres du prochain contrôle (agenda.js).
 goals:()=>({topics:[...(state.adaptive?.goals?.topics||[])],date:state.adaptive?.goals?.date||""}),
 setGoals:goals=>adaptiveContext().updateAdaptive({goals:ADAPT.sanitizeGoals(goals,TOPICS)})
});
/* Entraînement infini : réussites récentes par compétence, bonnes réponses par jour, records du chrono. */
function trainingState(){
 const t=state.training&&typeof state.training==="object"?state.training:{};
 for(const key of ["skills","days","best"])if(!t[key]||typeof t[key]!=="object")t[key]={};
 return state.training=t;
}
const todayKey=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
function countToday(){
 const days=trainingState().days,key=todayKey();days[key]=(Number(days[key])||0)+1;
 const old=Object.keys(days).sort();while(old.length>400)delete days[old.shift()];
}
// La difficulté monte après deux réussites de suite sans aide, et redescend après un échec.
function recordTraining({id,topic:topicId,ok,autonomous,seed,d,reponse,reprise}){
 window.MathEvoCarnet?.note(trainingState(),{id,seed,d,reponse,ok,reprise});
 const skills=trainingState().skills,s=skills[id]||{n:0,ok:0,last:[],d:1};
 s.n++;if(ok)s.ok++;
 s.last=[...(Array.isArray(s.last)?s.last:[]),ok?1:0].slice(-10);
 if(!ok)s.d=Math.max(1,(s.d||1)-1);
 else if(autonomous&&s.last.slice(-2).join("")==="11")s.d=Math.min(3,(s.d||1)+1);
 s.t=Date.now();skills[id]=s;
 if(ok)countToday();
 state.reviewCount++;
 if(topic(topicId))recordEvidence({topic:topicId,itemId:"train:"+id,score:ok?1:0,source:"recall"});
 persistSoon();
}
// Les chapitres du niveau choisi, avec les exercices déjà réussis.
function levelProgram(level=myLevel()){
 const solved=new Set(state.solved);
 return BIB.range(TOPICS,level,VIG.noms).flatMap(([group,topics])=>topics.map(t=>{const own=exercisesOf(t.id);return{id:t.id,title:t.title,group,total:own.length,done:own.filter(e=>solved.has(e.id)).length};}));
}
const adaptiveContext=()=>({
 topics:TOPICS,esc,richText,typeset,toast,go,
 getAdaptive:()=>state.adaptive,
 getReviews:()=>state.reviews,
 nextQueue:limit=>ADAPT.recommendations(state.adaptive,state.reviews,TOPICS,EXERCISES,{premium:premiumNow()},limit+1).slice(1),
 dueCount:()=>dueTopics().length,
 openExercise:id=>{go("exercises");openExercise(id);},
 openCourse:id=>openThemePage(id,"course"),
 updateAdaptive:patch=>{state.adaptive={...state.adaptive,...patch};ensureAdaptive();save();},
 eraseAdaptive:()=>{
  state.adaptive={...ADAPT.emptyAdaptive(),level:state.adaptive.level,enabled:state.adaptive.enabled,migratedAt:Date.now()};workTimer=null;
  Object.assign(state,{assist:{},attempts:{},solved:[],mastered:[],reviews:{},cardReviews:{},diagnostic:null,proofReviews:[],proofPriorities:{}});
  try{localStorage.removeItem(STORE.BEFORE_REPLACE_KEY);localStorage.removeItem(STORE.CORRUPT_KEY);}catch(error){console.warn(error);}
  save();renderProgress();toast("Suivi pédagogique effacé.");},
 record:recordEvidence,
 persist:()=>save(),
 markAssisted,
 misreadProof:review=>proofFlow.reportMisread(proofExercise(review.exerciseId),review),
 confirmProof:(review,score,errorTags)=>{
  if(!PROOF.assess(PROOF.parseReport(review.reply),review.lines?.length).usable||!review.lines?.length)return;
  recordEvidence({topic:review.topic,itemId:review.exerciseId,score,errorTags,source:"proof",assisted:review.assisted===true,difficulty:EXERCISES.find(e=>e.id===review.exerciseId)?.difficulty,verifiedBy:"ai-confirmed"},{replace:true});
  review.status="recorded";
  state.proofPriorities=state.proofPriorities||{};
  if(score<1)state.proofPriorities[review.topic]={active:true,createdAt:Date.now(),exerciseId:review.exerciseId,summary:String(PROOF.parseReport(review.reply).sections.PREMIERE_ERREUR||"").slice(0,260)};
  else if(state.proofPriorities[review.topic])state.proofPriorities[review.topic].active=false;
  save();
 }
});
const currentRecommendation=()=>adaptiveOn()?ADAPT.recommend(state.adaptive,state.reviews,TOPICS,EXERCISES,{premium:premiumNow()}):null;
/* Temps de résolution : seules comptent les périodes où l'exercice est affiché à l'écran, avec une activité
   dans les 10 dernières minutes. Il informe le profil et ne pénalise jamais le niveau. */
let workTimer=null,lastActivityAt=Date.now();
["pointerdown","keydown","scroll","touchstart"].forEach(name=>window.addEventListener(name,()=>{lastActivityAt=Date.now();},{passive:true,capture:true}));
setInterval(()=>{if(workTimer&&activeExercise===workTimer.id&&!document.hidden&&Date.now()-lastActivityAt<600000&&$("#view-exercises")?.classList.contains("active"))workTimer.seconds+=5;},5000);
// Accompagnement de l'exercice ouvert, selon le niveau actuel sur la notion.
function supportForExercise(e){
 if(!adaptiveOn())return null;
 const history=state.adaptive.events.filter(x=>x.competencyId===e.topic&&x.source!=="recall");
 return ADAPT.supportFor(ADAPT.estimate(state.adaptive,e.topic).level,history);
}
function supportMarkup(e,support){
 if(!support)return"";
 const method=support.key==="guided"?topic(e.topic)?.methods?.[0]:null;
 return '<div class="ad-support ad-support-'+support.key+'"><b>'+esc(support.label)+'</b><span>'+esc(support.text)+'</span>'+(method?'<div class="ad-support-method"><b>Méthode à revoir :</b> '+richText(method)+'</div>':'')+'</div>';
}
// Exercice proposé pour vérifier une remédiation.
function practiceTopic(id){
 const level=adaptiveOn()?ADAPT.estimate(state.adaptive,id).level:null;
 const picked=adaptiveOn()?ADAPT.selectExercise(id,level,state.adaptive,EXERCISES,{premium:premiumNow()}):null;
 const exercise=picked?.exercise||EXERCISES.find(e=>e.topic===id&&(premiumNow()||e.difficulty!=="Avancé"));
 if(exercise)adaptiveContext().openExercise(exercise.id);else{go("exercises");toast("Aucun autre exercice disponible sur cette notion aujourd'hui.");}
}
const skillsUI=window.MathEvoSkillsUI({
 esc,typeset:typesetExercise,
 events:()=>adaptiveOn()?state.adaptive.events:[],
 record:(chapter,id,correct,error)=>{recordEvidence({topic:chapter,itemId:"q:"+id,score:correct?1:0,errorTags:correct||!error?[]:[error],source:"recall"});save();},
 openCourse:id=>adaptiveContext().openCourse(id),
 openLab:id=>LAB.openExperience(id,()=>go("visuals")),
 nextExercise:practiceTopic
});
// Un résultat juste ne suffit pas si la question de compréhension échoue : la réussite devient « avec aide ».
function downgradeSuccess(e,recorded,error,newlySolved){
 if(recorded){recorded.independent=false;recorded.errorTags=error?[error]:[];const review=ADAPT.reviewFor(state.adaptive,e.topic);if(review)state.reviews[e.topic]=review;}
 if(newlySolved)state.solved=state.solved.filter(id=>id!==e.id);
 const legacy=state.attempts[e.topic];
 if(legacy){legacy.independent=0;legacy.lastScore=0.5;const last=legacy.history?.[legacy.history.length-1];if(last&&last.exerciseId===e.id)last.score=0.5;}
 save();
}
// Le message reste le temps d'être lu ; un nouveau message ne disparaît plus à la fin du délai du précédent.
let toastTimer=null;
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),Math.min(7000,Math.max(2600,String(msg).length*60)));}
// Réutilise une transition courte pour chaque changement de niveau ou de contenu.
function animateContent(el){
 if(!el)return;
 el.classList.remove("content-enter");
 void el.offsetWidth;
 el.classList.add("content-enter");
}
function closeMobileSidebar(){const sidebar=$("#sidebar"),backdrop=$("#sidebarBackdrop");sidebar?.classList.remove("open");backdrop?.classList.remove("visible");document.body.classList.remove("sidebar-open");}
/* Menu : le niveau choisi en haut suit l'élève dans chaque rubrique, et le fil d'Ariane dit où il est. */
const myLevel=()=>state.adaptive?.level||"";
/* 3ème : un seul domaine (« Brevet »), pas de séparation analyse / algèbre ; les thèmes font la différence. */
const COLLEGE="3ème",BREVET="Brevet";
const isCollege=()=>myLevel()===COLLEGE;
// Les notions comptées dans la progression : celles du collège pour un élève de 3ème, les autres sinon.
const scopedTopics=()=>{const level=myLevel();return level===COLLEGE?TOPICS.filter(t=>t.level===COLLEGE):level?TOPICS.filter(t=>t.level!==COLLEGE):TOPICS;};
const ALL_EXAM_LEVELS=["Première","Terminale","3ème","Seconde","L1","Sup","Spé"];
const VIEW_NAMES={controles:"Contrôles blancs",fiches:"Fiches de révision",preuves:"Démonstrations",home:"Accueil",courses:"Cours",exercises:"Exercices",exams:"Examens",colles:"Colles",tutor:"Tuteur IA",visio:"Cours en visio",visuals:"Laboratoire visuel",training:"Entraînement infini",presentation:"Découvrir MathEvo",review:"Révisions",progress:"Ma progression",premium:"Abonnements MathEvo",coach:"Coaching",suivi:"Suivi parents",avis:"Avis",settings:"Paramètres"};
let navLevel=null;
const currentView=()=>document.querySelector(".view.active")?.id.replace("view-","")||"home";
// Cours et exercices partagent la même bibliothèque (chapitres.js) : un niveau, un domaine facultatif, puis un chapitre ouvert.
// Le niveau affiché est celui de l'élève, sauf s'il en choisit un autre sur la page.
const BIB=window.MathEvoChapitres,PARCOURS=window.MathEvoParcours;
let courseLevel="",courseDomain="",exLevel="",exDomain="",exTopic="",exDifficulty="";
const shownCourseLevel=()=>courseLevel||myLevel(),shownExerciseLevel=()=>exLevel||myLevel();
function resetCourses(){courseLevel="";courseDomain="";activeTopic=null;$("#courseSearch").value="";}
function resetExercises(){exLevel="";exDomain="";exTopic="";exDifficulty="";activeExercise=null;$("#exerciseSearch").value="";}
// Les exercices de chaque chapitre, du plus simple au plus exigeant.
const RANK={Facile:0,"Intermédiaire":1,"Avancé":2};
const exercisesOf=(()=>{let map=null,size=-1;return id=>{if(size!==EXERCISES.length){map=new Map();EXERCISES.forEach(e=>{if(!map.has(e.topic))map.set(e.topic,[]);map.get(e.topic).push(e);});map.forEach(list=>list.sort((a,b)=>RANK[a.difficulty]-RANK[b.difficulty]));size=EXERCISES.length;}return map.get(id)||[];};})();
// Menu : une seule rubrique ouverte à la fois. Changer de page ouvre la sienne ; ensuite, l'élève ouvre et ferme comme il veut.
let navView=null;
function openNavGroup(group){$$(".nav-group").forEach(g=>{const on=g===group;g.classList.toggle("open",on);g.querySelector(".nav-toggle").setAttribute("aria-expanded",String(on));});}
function syncNav(){
 const view=currentView(),parts=[VIEW_NAMES[view]||view];
 if(view==="courses")parts.push(BIB.nomNiveau(shownCourseLevel()),topic(activeTopic)?topic(activeTopic).title:courseDomain);
 if(view==="exercises")parts.push(BIB.nomNiveau(shownExerciseLevel()),topic(exTopic)?topic(exTopic).title:exDomain);
 if(view==="review")parts.push(BIB.nomNiveau(reviewLevel()),topic(reviewScope.topic)?topic(reviewScope.topic).title:reviewScope.domaine);
 const crumb=$("#crumb"),text=parts.filter(Boolean).join(" · ");
 if(crumb&&crumb.dataset.source!==text){crumb.dataset.source=text;crumb.textContent=text;}
 if(view!==navView){navView=view;openNavGroup($$(".nav-group").find(g=>g.dataset.group.split(" ").includes(view)));}
 $(".sidebar .profile")?.classList.toggle("active",view==="settings");
}
function syncLevel(){
 const level=myLevel(),select=$("#navLevel"),colles=$("#navColles");
 if(select&&select.value!==level)select.value=level;
 if(colles)colles.hidden=!!level&&level!=="Sup"&&level!=="Spé";
 document.documentElement.dataset.level=level;
 if(navLevel===level)return;
 const first=navLevel===null;navLevel=level;
 if(first)return;
 resetCourses();resetExercises();
 reviewScope={level:"",domaine:"",topic:""};
 const view=currentView();
 if(view==="courses")renderCourses();
 if(view==="exercises")renderExercises();
 if(view==="exams"){presetExams();renderExamView();}
 if(view==="colles"){presetColles();renderColleView();}
 if(view==="review")renderReviewStart();
 syncNav();
}
function presetExams(){
 const level=myLevel(),prepa=level==="Sup"||level==="Spé";
 setExamLevels(!level?ALL_EXAM_LEVELS:prepa?["Sup","Spé"]:[level],level||$("#examLevel")?.value||"Première");
 if(level===COLLEGE&&$("#examDuration"))$("#examDuration").value="120";
}
function presetColles(){const level=myLevel();if((level==="Sup"||level==="Spé")&&$("#colleLevel"))$("#colleLevel").value=level;}
/* Un clic dans le menu : la rubrique reprend où l'élève l'avait laissée ; un second clic revient à son début. */
function openMenu(view){
 const again=currentView()===view;
 if(again&&view==="courses")resetCourses();
 if(again&&view==="exercises")resetExercises();
 go(view);
}
const VIEWS=["controles","fiches","preuves","premium","coach","suivi","avis","home","training","visio","courses","exercises","exams","colles","tutor","visuals","presentation","review","progress","settings"];
// Les anciens liens vers la page « Animations » mènent au labo, où se trouvent maintenant les vidéos.
const viewFromHash=()=>{const hash=location.hash.slice(1),name=hash==="animations"?"visuals":hash;return VIEWS.includes(name)&&document.getElementById("view-"+name)?name:null;};
let navigated=false;
function go(view,options){
 flushPending();
 const currentLeft=currentView();
 if(STORE_BUILD&&["tutor","colles","premium","coach","suivi","visio","avis"].includes(view))view="home";
 if(options?.history!==false&&viewFromHash()!==view)history[options?.replace?"replaceState":"pushState"]({view},"",location.pathname+location.search+"#"+view);
 $$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));
 $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 closeMobileSidebar();
 if(view==="courses")renderCourses();
 if(view==="exercises")renderExercises();
 // Accueil, recherche, lien direct ou rechargement : la page prend le niveau de l'élève, comme depuis le menu.
 if(view==="exams"){if(!navigated||currentLeft!=="exams")presetExams();renderExamView();}
 if(view==="colles"){if(!navigated||currentLeft!=="colles")presetColles();renderColleView();}
 navigated=true;
 if(view==="progress")renderProgress();
 if(view==="premium")window.MathEvoPremiumPreview?.show();
 if(view==="coach")window.MathEvoCoaching?.show();
 if(view==="suivi")window.MathEvoSuivi?.show();else if(currentLeft==="suivi")window.MathEvoSuivi?.leave();
 if(view==="avis")window.MathEvoAvis?.show();
 if(view==="tutor"){renderTutorGate();renderTutorContext();}
 if(view==="visuals")LAB.show();else LAB.pause();
 if(view==="training")window.MathEvoTraining?.show();else window.MathEvoTraining?.leave();
 if(view==="controles")window.MathEvoControles?.show();else if(currentLeft==="controles")window.MathEvoControles?.leave();
 if(view==="fiches")window.MathEvoFiches?.show();else if(currentLeft==="fiches")window.MathEvoFiches?.leave();
 if(view==="preuves")window.MathEvoPreuves?.show();else if(currentLeft==="preuves")window.MathEvoPreuves?.leave();
 if(view==="home")window.MathEvoHome?.render();
 $$("video").forEach(video=>{if(!video.closest("#view-"+view))video.pause();});
 if(view==="review")renderReviewStart();
 syncNav();
 window.scrollTo({top:0,behavior:"instant"})
}
function renderDashboard(){
 syncLevel();
 window.MathEvoHome?.render();
 const scope=scopedTopics(),pct=Math.round(100*scope.filter(t=>mastered(t.id)).length/scope.length);
 $("#streak").textContent=state.streak;$("#streakLabel").textContent=state.streak>1?"jours d’affilée":"jour";renderSummary();
 const next=chooseNextTopic();$("#dailyTitle").textContent=next?"Travailler : "+next.title:"Entretenir tes acquis";$("#dailyDescription").textContent=next?next.summary:"Toutes les notions ont été travaillées. Profite de cette séance pour consolider les notions déjà vues.";$("#bigProgress").textContent=pct+"%";$("#bigProgressBar").style.width=pct+"%";renderProofPriorities();
 if(adaptiveOn()){ADAPT_UI.renderDaily(adaptiveContext(),currentRecommendation());}
 else{const why=$("#dailyWhy"),meta=$("#dailyMeta"),start=$("#dailyStart");if(why)why.innerHTML="";if(meta)meta.innerHTML="";if(start){start.textContent="Commencer les exercices →";start.onclick=()=>go("exercises");}}
 ADAPT_UI.renderCockpit(adaptiveContext());
}
/* Les trois questions du tableau de bord : ce que je maîtrise, ce qu'il reste, quoi faire maintenant. */
/* Progression globale : chaque notion compte selon son niveau (fragile, en cours, acquise, maîtrisée). */
function masteryRatio(){
 const weight={unassessed:0,emerging:.2,developing:.5,proficient:.9,secure:1};
 let total=0;const scope=scopedTopics();
 for(const topic of scope){
  if(adaptiveOn())total+=weight[ADAPT.estimate(state.adaptive,topic.id).level]||0;
  else total+=mastered(topic.id)?1:(state.attempts[topic.id]?.independent>=1?.4:0);
 }
 return scope.length?Math.min(1,total/scope.length):0;
}
/* Barre rouge au départ, qui vire à l'orange, au jaune puis au vert franc à mesure que l'élève progresse. */
function masteryMeter(){
 const ratio=masteryRatio(),percent=Math.round(ratio*100),hue=Math.round(ratio*130);
 const width=Math.max(5,percent);
 return '<div class="mastery-meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'" aria-label="Progression globale"><span style="width:'+width+'%;--hue:'+hue+'"></span></div><small class="mastery-caption"><b>'+percent+' %</b> de ta progression globale</small>';
}
function renderSummary(){
 const host=$("#homeSummary");if(!host)return;
 const scope=scopedTopics(),known=scope.filter(t=>mastered(t.id)),due=dueTopics();
 const fragile=adaptiveOn()?ADAPT.priorityGaps(state.adaptive,TOPICS).map(x=>x.topic):[];
 const todo=fragile.concat(due.filter(t=>!fragile.some(f=>f.id===t.id)));
 const names=list=>'<ul>'+list.slice(0,3).map(t=>'<li><button type="button" data-summary-course="'+t.id+'">'+esc(t.title)+'</button></li>').join("")+(list.length>3?'<li class="subtle">et '+nb(list.length-3,"autre","autres")+'</li>':'')+'</ul>';
 const card=(key,label,title,body)=>'<article class="panel summary-card" data-summary="'+key+'"><div class="eyebrow">'+label+'</div><h3>'+esc(title)+'</h3>'+body+'</article>';
 const rec=currentRecommendation(),fallback=rec?null:chooseNextTopic();
 host.innerHTML=card("known","CE QUE JE MAÎTRISE",nb(known.length,"notion","notions")+" sur "+scope.length,masteryMeter()+(known.length?names(known):'<p class="subtle">Pas encore : une notion est acquise après deux exercices différents réussis seul.</p>'))+
  card("todo","CE QUE JE DOIS TRAVAILLER",todo.length?nb(todo.length,"notion","notions"):"Rien d’urgent",todo.length?names(todo)+'<small>'+nb(fragile.length,"fragile","fragiles")+' · '+nb(due.length,"révision due","révisions dues")+'</small>':'<p class="subtle">Aucune lacune repérée ni révision due pour le moment.</p>')+
  card("next","MA PROCHAINE ACTION",rec?rec.topic.title:fallback?fallback.title:"Entretenir mes acquis",(rec?'<p>'+esc(rec.questionType+" · "+rec.exercise.difficulty)+'</p><small>Les raisons sont détaillées juste en dessous.</small>':'<p class="subtle">Choisis un exercice pour avancer.</p>')+'<button class="btn primary" type="button" id="summaryStart">Commencer →</button>');
 host.querySelectorAll("[data-summary-course]").forEach(b=>b.onclick=()=>adaptiveContext().openCourse(b.dataset.summaryCourse));
 $("#summaryStart").onclick=()=>rec?adaptiveContext().openExercise(rec.exercise.id):go("exercises");
}
function chooseNextTopic(){
 const due=dueTopics().sort((a,b)=>(state.reviews[a.id]?.due||0)-(state.reviews[b.id]?.due||0))[0];
 if(due)return due;
 const proofPriority=Object.entries(state.proofPriorities||{}).filter(([,p])=>p&&p.active!==false).sort((a,b)=>(b[1].createdAt||0)-(a[1].createdAt||0)).map(([id])=>topic(id)).find(Boolean);
 if(proofPriority)return proofPriority;
 const scope=scopedTopics(),remaining=scope.filter(t=>!mastered(t.id));
 if(!remaining.length)return scope[0];
 const priority=t=>{
  let score=0;
  const a=state.attempts[t.id];
  if(a)score+=(a.lastScore??0)*3-Math.log1p(a.total||0);
  const prerequisites=t.prerequisites||[];
  score+=prerequisites.filter(p=>!mastered(p)).length*2;
  return score;
 };
 return remaining.sort((a,b)=>priority(a)-priority(b))[0];
}
function courseLevelOf(t){return t.level==="Lycée"||t.level==="Terminale"?"Terminale":t.level==="Prépa"?"Sup":t.level||"Autre";}
function courseTrackMatches(t,level){if(level==="Sup")return t.level==="L1"||t.level==="Prépa";if(level==="Spé")return t.level==="Spé"||t.level==="Prépa";return courseLevelOf(t)===level;}
const THEME=window.MathEvoTheme,VIG=window.MathEvoVignettes;
const DOMAINS=["Analyse","Algèbre","Probabilités"],PROBA="Probabilités";
function renderCourses(){
 const open=!!topic(activeTopic),grid=$("#courseThemes"),search=$("#courseSearch"),detail=$("#courseDetail");
 $("#view-courses").classList.toggle("sous-page",open);
 $("#courseTopicsView").hidden=!open;grid.hidden=$("#courseTete").hidden=open;
 if(open){detail.hidden=false;renderTopic(activeTopic);return;}
 activeTopic=null;detail.hidden=true;detail.innerHTML="";
 const level=shownCourseLevel();
 BIB.niveaux($("#courseNiveaux"),{actif:level,cle:"courses",choisit:value=>{resetCourses();courseLevel=value===myLevel()?"":value;renderCourses();syncNav();}});
 BIB.grille(grid,{topics:TOPICS,niveau:level,domaine:courseDomain,recherche:search.value,attribut:"data-topic",
  info:t=>{const steps=PARCOURS.de(t.id);return{etat:PARCOURS.etat(steps),frise:PARCOURS.mini(steps)};},
  choisit:id=>openTopic(id),changeDomaine:d=>{courseDomain=d;renderCourses();syncNav();}});
}
function openTopic(id){THEME.reset(id);activeTopic=id;window.MathEvoCoursePages?.reset(id);renderCourses();syncNav();animateContent($("#courseDetail"));window.scrollTo({top:0,behavior:"instant"});}
// Expérience du labo qui illustre chaque chapitre.
const LAB_BY_TOPIC={"b3-arithmetique":"euclide","b3-calcul":"fractions","b3-puissances":"puissances","b3-litteral":"identites","b3-equations":"balance","b3-fonctions":"affine","b3-affines":"affine","b3-proportion":"evolutions","b3-statistiques":"moyenne","b3-probabilites":"hasard","b3-pythagore":"pythagore","b3-thales":"thales","b3-trigo":"triangle","b3-transformations":"transformations","b3-espace":"solides","b3-algorithmique":"tortue","sec-calcul":"identites","sec-equations":"reference","sec-vectors":"chasles","sec-functions":"reference","sec-probability":"hasard","sec-numbers":"distance","pre-quadratic":"parabole","pre-scalar":"scalaire","pre-sequences":"escalier","pre-derivative":"derivative","pre-exponential":"exponentielle","pre-probability":"depistage","pre-geometry":"cercle","term-sequences":"sequence","term-functions":"derivative","term-probability":"binomiale","term-vectors":"espace","term-equations":"parabole","term-logarithm":"logarithme","term-integrals":"integral","term-differential":"slopefield","term-counting":"pascal","term-limits":"limit",trigonometry:"trig",probability:"depistage","term-complex":"produitcomplexe",complex:"complex3d","exp-arithmetic":"euclide","exp-graphs":"graphe",limits:"limit",continuity:"continuity",derivative:"derivative",integrals:"integral","vector-spaces":"vectors",basis:"basis","linear-maps":"kernel",matrices:"determinant",eigenvalues:"eigen",compactness:"normes",polynomials:"racinespoly","linear-systems":"linearmap","differential-equations":"slopefield",euclidean:"projection","prob-spaces":"depistage","prob-finite-rv":"binomiale","l1-sets":"injectivity","l1-complex":"racinesunite",series:"series",taylor:"taylor",multivariable:"gradient","spe-reduction":"diagonalization","spe-symmetric":"quadratique","spe-groups":"racinesunite","spe-function-series":"fourier","spe-power-series":"taylor","spe-integrals":"impropre","spe-differential":"slopefield","prob-discrete-rv":"poisson","prob-density":"densite","spe-normed":"normes"};
/* Page d'un chapitre : son titre, la frise des quatre étapes (theme-ui.js), puis le contenu de l'étape ouverte. */
function renderTopic(id){
 const t=topic(id);if(!t)return;
 const status=adaptiveOn()?ADAPT.estimate(state.adaptive,id):null;
 const picked=status?ADAPT.selectExercise(id,status.level,state.adaptive,EXERCISES,{premium:premiumNow()}):null;
 const linkedExercise=picked?.exercise||exercisesOf(id).find(e=>!lockedExercise(e))||exercisesOf(id)[0];
 const track=["Sup","Spé"].includes(shownCourseLevel())&&BIB.range([t],shownCourseLevel()).length?shownCourseLevel():"",level=track||courseLevelOf(t);
 const visual=LAB_BY_TOPIC[id]||null,ico=window.MathEvoIcon,proofs=window.MathEvoPreuves?.duTheme(id)||[];
 const definition=d=>'<div class="lesson-definition"><span>Définition</span><b>'+esc(d[0])+'</b><div>'+lessonText(d[1])+'</div></div>';
 const property=p=>'<div class="lesson-rule"><span>À retenir</span><div>'+lessonText(p)+'</div></div>';
 const theoremCard=th=>'<div class="theorem-card"><b>'+esc(th.title)+'</b><div class="theorem-statement">'+lessonText(th.statement)+'</div><details><summary>Comprendre la démonstration</summary><div class="theorem-proof">'+proofMarkup(th.proof)+'</div></details></div>';
 const section=(heading,body)=>body?'<section class="lesson-section"><div class="lesson-section-content"><h3>'+heading+'</h3>'+body+'</div></section>':"";
 const sections=t.lessonSections||[],linked=key=>new Set(sections.flatMap(s=>key==="theorem"?(s.theorem===undefined?[]:[s.theorem]):(s[key]||[])));
 const shownDefinitions=linked("definitions"),shownProperties=linked("properties"),shownTheorems=linked("theorem");
 const lesson=sections.map((s,i)=>{
  const pick=(list,indexes,markup)=>(indexes||[]).map(k=>list?.[k]).filter(Boolean).map(markup).join(""),theorem=(t.theorems||[])[s.theorem];
  return '<section class="lesson-section"><div class="lesson-section-content"><h3>'+esc(s.title)+'</h3><div class="lesson-prose">'+lessonText(s.body)+'</div>'+(window.MathEvoSchemas?.pour(id,i)||"")+pick(t.definitions,s.definitions,definition)+pick(t.properties,s.properties,property)+(theorem?theoremCard(theorem):"")+'</div></section>';
 }).join("");
 const rest=(list,shown,markup)=>(list||[]).filter((_,i)=>!shown.has(i)).map(markup).join("");
 // D'abord l'idée, expliquée pas à pas ; ensuite seulement les énoncés formels à retenir.
 const keyFacts=section("Les définitions à retenir",rest(t.definitions,shownDefinitions,definition))+section("Les propriétés à connaître",rest(t.properties,shownProperties,property));
 const otherTheorems=section("Théorèmes et démonstrations",rest(t.theorems,shownTheorems,theoremCard));
 const videoKey=window.MathEvoVideos.BY_TOPIC[id],video=videoKey?'<section class="lesson-section course-video"><div class="lesson-section-content">'+window.MathEvoVideos.markup(videoKey)+'</div></section>':"";
 const example=section("Exemple détaillé",t.example?'<div class="example-box">'+lessonText(t.example)+'</div>':"");
 const aside=(name,title,list)=>(list||[]).length?'<aside class="'+name+'"><b>'+title+'</b>'+list.map(x=>'<div>'+lessonText(x)+'</div>').join("")+'</aside>':"";
 const methods=(t.methods||[]).length?'<aside class="lesson-summary"><h3>'+(t.methods.length>1?"Les méthodes à retenir":"Une méthode à retenir")+'</h3>'+t.methods.map(x=>'<div class="lesson-method"><div>'+lessonText(x)+'</div></div>').join("")+'</aside>':"";
 const rigor=track?'<aside class="prepa-rigor-note"><b>Exigence de prépa · '+esc(track)+'</b><p>Chaque démonstration doit annoncer ses hypothèses, préciser les ensembles et les quantificateurs, citer le résultat utilisé en vérifiant toutes ses conditions, puis justifier chaque implication. Une conclusion seule ne suffit pas.</p></aside>':"";
 const before=(t.prerequisites||[]).map(topic).filter(Boolean),prerequisites=before.length?'<div class="course-prerequisites"><b>À connaître avant ce chapitre</b><div>'+before.map(p=>'<button type="button" data-prerequisite="'+p.id+'">'+esc(p.title)+'</button>').join("")+'</div></div>':"";
 const tool=(key,icon,label)=>'<button type="button" id="'+key+'">'+ico(icon)+'<span>'+label+'</span></button>';
 $("#courseDetail").innerHTML='<button type="button" class="course-back course-back-list" id="courseBackList">← Tous les chapitres</button>'+
  '<header class="ch-tete '+VIG.duTheme(t).classe+'"><span class="tuile">'+(VIG.svg(id)||VIG.duTheme(t).symbole)+'</span><div class="ch-nom"><p class="ch-ou">'+esc(t.strand||t.category)+' · '+esc(BIB.nomNiveau(level))+'</p><h2>'+esc(t.title)+'</h2><p class="lead">'+esc(t.summary)+'</p></div><span class="ch-tampon">'+PARCOURS.tampon(id)+'</span></header><p class="course-meta" hidden></p>'+
  rigor+prerequisites+lesson+keyFacts+otherTheorems+video+example+aside("lesson-warning lesson-counter","Contre-exemples à connaître",t.counterExamples)+methods+aside("lesson-warning","Points de vigilance",t.commonErrors)+
  '<div class="detail-actions ch-outils" role="group" aria-label="Outils du chapitre">'+(window.MathEvoFiches?tool("topicFiche","fiche","Fiche de révision"):"")+proofs.map((p,i)=>tool("topicPreuve"+i,"puzzle","Reconstituer : "+esc(p.titre))).join("")+(visual?tool("topicVisual","labo","Voir dans le labo"):"")+tool("topicTutor","tuteur","Demander au tuteur")+tool("topicExercise","crayon","Un exercice conseillé")+tool("topicReview","calendrier","Revoir plus tard")+(SKILLS.has(id)?tool("topicDiagnose","cible","Trouver ce qui bloque"):"")+'</div><div id="courseSkill" class="skill-host" hidden></div>';
 const on=(key,action)=>{const b=$("#"+key);if(b)b.onclick=action;};
 on("topicDiagnose",()=>skillsUI.diagnose($("#courseSkill"),id));
 on("courseBackList",()=>{window.MathEvoCoursePages?.reset(id);activeTopic=null;renderCourses();syncNav();animateContent($("#courseThemes"));toPageTop();});
 $$("#courseDetail [data-prerequisite]").forEach(b=>b.onclick=()=>openTopic(b.dataset.prerequisite));
 on("topicExercise",()=>{if(linkedExercise){go("exercises");openExercise(linkedExercise.id);}else toast("Aucun exercice n’est encore associé à cette notion.");});
 on("topicTutor",()=>openTutorWithContext("Je travaille la notion « "+t.title+" ».\n\n"+t.summary+"\n\nAide-moi à comprendre la méthode avec un indice progressif, sans donner directement la solution.",{type:"course",topic:t.title,level,summary:t.summary}));
 on("topicReview",()=>scheduleReview(id,1));
 on("topicVisual",()=>LAB.openExperience(visual,()=>go("visuals")));
 on("topicFiche",()=>window.MathEvoFiches.ouvre(id));
 proofs.forEach((p,i)=>on("topicPreuve"+i,()=>window.MathEvoPreuves.ouvre(p.id,id)));
 window.MathEvoCoursePages?.paginate($("#courseDetail"),id);
 THEME.decorate($("#courseDetail"),t,themeContext(level));
 typeset($("#courseDetail"));
}
function themeContext(level){return{exercises:EXERCISES,chains:window.CHAINS,level,solved:state.solved,premium:premiumNow(),esc,richText:exerciseRichText,typeset:typesetExercise,label:exerciseLabel,total:id=>exercisesOf(id).length,
 assisted:id=>markAssisted(id,"solution"),open:openChainExercise,theme:openThemePage,all:id=>window.MathEvoApp.openExercises(id),
 panels:{skills:(host,id)=>window.MathEvoTraining.panneau(host,id),test:(host,id)=>window.MathEvoControles.panneau(host,id)}};}
function openChainExercise(id){if($("#exerciseSearch"))$("#exerciseSearch").value="";go("exercises");openExercise(id);window.scrollTo({top:0,behavior:"instant"});}
// Ouvre la page d'un thème (cours, exercice type, chaîne) depuis n'importe quel écran.
function openThemePage(id,tab){const t=topic(id);if(!t)return;resetCourses();activeTopic=id;window.MathEvoCoursePages?.reset(id);THEME.setTab(id,tab||"practice");go("courses");}
function exerciseLevelOf(e){const t=topic(e.topic);const raw=t?.level==="Prépa"?"Prépa":(e.level||courseLevelOf(t||{}));return raw==="Lycée"?"Terminale":raw;}
/* Exercices : la grille des chapitres, puis la liste d'un chapitre, puis l'exercice. La recherche parcourt tout le niveau. */
function renderExercises(){
 if(activeExercise&&!EXERCISES.some(e=>e.id===activeExercise))activeExercise=null;
 if(activeExercise)exTopic=EXERCISES.find(e=>e.id===activeExercise).topic;
 const open=!!topic(exTopic),grid=$("#exerciseThemes"),search=$("#exerciseSearch").value.trim(),level=shownExerciseLevel();
 $("#view-exercises").classList.toggle("sous-page",open);
 $("#exerciseTopicsView").hidden=!open;grid.hidden=$("#exerciseTete").hidden=open;
 if(open){renderExerciseBrowser();return;}
 exTopic="";
 BIB.niveaux($("#exerciseNiveaux"),{actif:level,cle:"exercises",choisit:value=>{resetExercises();exLevel=value===myLevel()?"":value;renderExercises();syncNav();}});
 if(search&&level){grid.innerHTML=exerciseResults(search,level);bindExercises(grid);typesetExercise(grid);return;}
 const solved=new Set(state.solved),exam=examOfLevel(level);
 BIB.grille(grid,{topics:TOPICS,niveau:level,domaine:exDomain,recherche:"",attribut:"data-ex-topic",
  info:t=>{const own=exercisesOf(t.id),done=own.filter(e=>solved.has(e.id)).length;return{etat:done?done+" / "+own.length+(done>1?" réussis":" réussi"):own.length+" exercices",frise:'<span class="prog-barre" aria-hidden="true"><i style="width:'+(own.length?Math.round(100*done/own.length):0)+'%"></i></span>'};},
  choisit:id=>{exTopic=id;exDifficulty="";activeExercise=null;renderExercises();syncNav();animateContent($("#exerciseWorkspace"));toPageTop();},
  changeDomaine:d=>{exDomain=d;renderExercises();syncNav();},
  suite:exam?'<button type="button" class="bib-examen" data-ex-examens>'+window.MathEvoIcon("copie")+'<span><b>'+exam+'</b><small>'+(STORE_BUILD?"Annales officielles et sujets importés":"Sujets complets en temps limité, avec barème et corrigé")+'</small></span>'+window.MathEvoIcon("fleche")+'</button>':""});
 const exams=grid.querySelector("[data-ex-examens]");if(exams)exams.onclick=()=>window.MathEvoApp.openExams();
}
const examOfLevel=level=>({[COLLEGE]:"Préparer le brevet",Seconde:STORE_BUILD?"":"Faire un sujet complet","Première":"Préparer l’épreuve anticipée",Terminale:"Préparer le bac",L1:"Préparer les partiels",Sup:"Préparer les concours","Spé":"Préparer les concours"})[level]||"";
/* Un titre généré (« Suites — Facile · Exercice 04 ») ne dit rien : on montre le début de l'énoncé à la place. */
const GENERIC=/ — (Facile|Intermédiaire|Avancé) · Exercice \d+$/;
const isGeneric=e=>GENERIC.test(e.titleFr||e.title);
const exerciseLabel=e=>exerciseRichText(isGeneric(e)?BIB.apercu(e.question):e.title).replace(/^<p>|<\/p>$/g,"");
const lockedExercise=e=>e.difficulty==="Avancé"&&!premiumNow();
const exerciseCard=(e,number)=>'<button type="button" class="exercise-item'+(state.solved.includes(e.id)?" fait":"")+(lockedExercise(e)?" ferme":"")+'" data-ex="'+esc(e.id)+'"><span class="ex-num">'+number+'</span><span class="ex-titre">'+exerciseLabel(e)+'</span><span class="ex-bas"><span class="difficulty '+e.difficulty.toLowerCase()+'">'+e.difficulty+'</span><i>'+(state.solved.includes(e.id)?window.MathEvoIcon("coche")+"<span>Réussi</span>":lockedExercise(e)?"Premium":"")+'</i></span></button>';
function bindExercises(host){host.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>{if(lockedExercise(EXERCISES.find(e=>e.id===b.dataset.ex)||{})){showPremium();return;}openExercise(b.dataset.ex);});}
function exerciseResults(search,level){
 const words=BIB.motsDe(search),found=[];
 BIB.range(TOPICS,level,VIG.noms).forEach(([,topics])=>topics.forEach(t=>{const list=exercisesOf(t.id).filter(e=>{const text=BIB.plat(e.title+" "+e.question+" "+t.title);return words.every(w=>text.includes(w));});if(list.length)found.push([t,list]);}));
 const total=found.reduce((n,[,list])=>n+list.length,0);
 if(!total)return '<div class="bib-vide"><p>Aucun exercice ne correspond à « '+esc(search)+' ».</p><p class="subtle">Essaie un mot plus court, comme « dérivée » ou « suite ».</p></div>';
 let shown=0;
 return '<p class="bib-total">'+total+(total>1?" exercices trouvés":" exercice trouvé")+(total>60?", les 60 premiers sont affichés":"")+'</p>'+found.map(([t,list])=>{const part=list.slice(0,Math.max(0,60-shown));shown+=part.length;return part.length?'<section class="bib-groupe '+VIG.duTheme(t).classe+'"><h2><span class="tuile">'+VIG.svg(t.id)+'</span>'+esc(t.title)+' <small>'+list.length+(list.length>1?" exercices":" exercice")+'</small></h2><div class="ex-cartes">'+part.map(e=>exerciseCard(e,exercisesOf(t.id).indexOf(e)+1)).join("")+'</div></section>':"";}).join("");
}
// Chaque étape (liste, exercice) est une page à part : on repart toujours du haut.
function toPageTop(){window.scrollTo(0,0);document.querySelector(".main")?.scrollTo?.(0,0)}
function renderExerciseBrowser(){
 const t=topic(exTopic),work=$("#exerciseWorkspace"),layout=$(".exercise-layout"),all=exercisesOf(t.id),reading=!!activeExercise;
 work.hidden=false;work.classList.toggle("exercise-page-open",reading);layout.classList.toggle("exercise-open",reading);
 if(reading){renderExercise(activeExercise);return;}
 $("#exerciseDetail").innerHTML="";
 const solved=new Set(state.solved),done=all.filter(e=>solved.has(e.id)).length,levels=Object.keys(RANK).filter(d=>all.some(e=>e.difficulty===d));
 if(!levels.includes(exDifficulty))exDifficulty="";
 const list=all.filter(e=>!exDifficulty||e.difficulty===exDifficulty),status=adaptiveOn()?ADAPT.estimate(state.adaptive,t.id).level:null;
 const advice=adaptiveOn()?ADAPT.selectExercise(t.id,status,state.adaptive,EXERCISES,{premium:premiumNow()})?.exercise:null;
 $("#exerciseTopicHeading").innerHTML='<span class="tuile '+VIG.duTheme(t).classe+'">'+(VIG.svg(t.id)||VIG.duTheme(t).symbole)+'</span><div class="ch-nom"><h2>'+esc(t.title)+'</h2><p class="lead">'+(done?done+" / "+all.length+(done>1?" exercices réussis":" exercice réussi"):all.length+" exercices, du plus simple au plus exigeant")+'</p></div><button type="button" class="btn ghost" data-vers-cours>'+window.MathEvoIcon("livre")+' Voir le cours</button>';
 $("#exerciseTopicHeading [data-vers-cours]").onclick=()=>openThemePage(t.id,"course");
 $("#exerciseFiltres").innerHTML='<button type="button" data-ex-diff=""'+(exDifficulty?"":' class="active"')+' aria-pressed="'+!exDifficulty+'">Tous <small>'+all.length+'</small></button>'+levels.map(d=>'<button type="button" data-ex-diff="'+d+'"'+(exDifficulty===d?' class="active"':"")+' aria-pressed="'+(exDifficulty===d)+'">'+d+' <small>'+all.filter(e=>e.difficulty===d).length+'</small></button>').join("");
 $$("#exerciseFiltres [data-ex-diff]").forEach(b=>b.onclick=()=>{exDifficulty=b.dataset.exDiff;renderExerciseBrowser();});
 $("#exerciseList").innerHTML=(advice&&!exDifficulty&&!solved.has(advice.id)?'<button type="button" class="ex-conseil" data-ex="'+esc(advice.id)+'">'+window.MathEvoIcon("cible")+'<span><small>Conseillé pour toi</small><b>'+exerciseLabel(advice)+'</b></span>'+window.MathEvoIcon("fleche")+'</button>':"")+'<div class="ex-cartes">'+list.map(e=>exerciseCard(e,all.indexOf(e)+1)).join("")+'</div>';
 bindExercises($("#exerciseList"));typesetExercise($("#exerciseList"));
}
// Examens : la page s'adapte au niveau (pas de concours au lycée, uniquement un sujet généré par l'IA en Seconde).
const LYCEE_EXAM_LEVELS=["Seconde","Première","Terminale"];
function setExamLevels(levels,selected){
 const select=$("#examLevel");if(!select)return;
 select.innerHTML=levels.map(l=>'<option value="'+esc(l)+'">'+esc(l)+"</option>").join("");
 select.value=levels.includes(selected)?selected:levels[0];
 fillThemeSelect($("#examCategory"),select.value);
}
// En prépa, la liste propose aussi chacun des thèmes des cours de l'année.
function fillThemeSelect(select,level){
 if(!select)return;
 const year=level==="Sup"||level==="Spé"||level===COLLEGE?level:"";
 if(select.dataset.year===year)return;
 const previous=select.value,option=name=>'<option value="'+esc(name)+'">'+esc(name)+'</option>';
 select.innerHTML=year===COLLEGE?option("Mixte")+[...new Set(TOPICS.filter(t=>t.level===COLLEGE).map(t=>t.strand))].map(strand=>'<optgroup label="'+esc(strand)+'">'+TOPICS.filter(t=>t.strand===strand).map(t=>option(t.title)).join("")+'</optgroup>').join(""):["Mixte",...DOMAINS].map(option).join("")+(year?DOMAINS.map(domain=>{
  const list=TOPICS.filter(t=>t.category===domain&&courseTrackMatches(t,year));
  return list.length?'<optgroup label="'+esc(domain)+'">'+list.map(t=>option(t.title)).join("")+'</optgroup>':"";
 }).join(""):"");
 select.dataset.year=year;
 select.value=[...select.options].some(o=>o.value===previous)?previous:"Mixte";
}
// Un thème précis, par opposition à « Mixte » ou à un domaine entier.
const isCourseTheme=name=>name!=="Mixte"&&!DOMAINS.includes(name);
function configureExamPage(){
 const level=$("#examLevel")?.value||"L1",lycee=LYCEE_EXAM_LEVELS.includes(level),seconde=level==="Seconde",college=level===COLLEGE;
 fillThemeSelect($("#examCategory"),level);
 const show=(selector,on)=>$$(selector).forEach(node=>{node.hidden=!on;});
 show("#officialSubjects",!seconde);
 const tous=!myLevel(); // aucun niveau choisi : on montre les sujets de toutes les classes
 show("#view-exams [data-exam-kind=concours]",tous||!lycee&&!college);
 show("#view-exams [data-exam-kind=bac]",tous||lycee);
 show("#view-exams [data-exam-kind=brevet]",tous||college);
 const bac=$("#view-exams [data-exam-kind=bac]");
 if(bac){const name=bac.querySelector("b"),note=bac.querySelector("small");if(name)name.textContent="Bac de maths";if(note)note.textContent="Annales officielles de mathématiques · Éduscol";}
 const intro=$("#examIntro");
 if(intro&&STORE_BUILD){intro.textContent="Travaille sur les annales officielles, importe un sujet et rédige ta copie.";return;}
 if(intro)intro.textContent=college?"Deux heures, sur 20 : 20 minutes d’automatismes sans calculatrice, puis 1 h 40 de problèmes avec calculatrice.":seconde?"Entraîne-toi en temps limité, avec un barème et un corrigé détaillé.":level==="Première"?"L’épreuve anticipée dure 2 heures, sans calculatrice : des automatismes à réponses courtes sur 6 points, puis des exercices sur 14 points. Les sujets de 2026 commençaient encore par un QCM.":level==="Terminale"?"L’épreuve de spécialité dure 4 heures. Fais un sujet complet, ou avance exercice par exercice sur une annale.":"Fais un sujet complet, ou avance exercice par exercice sur une annale ou un sujet de ton prof.";
}
// Programme à respecter dans le sujet généré : jamais de notions d'un autre niveau.
function examProgramme(level){
 return ({
  "3ème":" Sujet au format du brevet (DNB) de mathématiques, programme de 3ème uniquement (arithmétique, calcul littéral, équations, fonctions linéaires et affines, proportionnalité, statistiques, probabilités, Pythagore, Thalès, trigonométrie, transformations, volumes, algorithmique) : aucune notion de lycée. Partie 1 : automatismes, 20 minutes sans calculatrice, 6 points, questions courtes indépendantes. Partie 2 : raisonnement et résolution de problèmes, 1 h 40, calculatrice autorisée, 14 points dont 2 pour la clarté et la précision de la rédaction, avec des exercices indépendants tirés de situations concrètes. Si la durée demandée est inférieure à 2 heures, réduis le sujet en proportion en gardant les deux parties.",
  Seconde:" Programme de Seconde générale uniquement (calcul numérique et algébrique, équations et inéquations, fonctions de référence et variations, vecteurs, géométrie repérée, statistiques et probabilités élémentaires, algorithmique) : aucune dérivée, aucun logarithme, aucune suite géométrique de Première ni de Terminale. Style d'un devoir surveillé de lycée.",
  Première:" Programme de Première (suites, dérivation, second degré, probabilités conditionnelles, trigonométrie, produit scalaire, exponentielle) : rien de Terminale ni de classe préparatoire. Style d'un devoir de lycée ou d'une épreuve de bac.",
  Terminale:" Programme de Terminale (limites, continuité, logarithme, intégrales, équations différentielles, dénombrement, probabilités) : rien de classe préparatoire. Style d'un sujet de bac."
 })[level]||"";
}

function openExercise(id){
 const e=EXERCISES.find(x=>x.id===id);if(!e)return;
 const t=topic(e.topic);
 // Un exercice d'un autre niveau que celui affiché : la bibliothèque suit, pour que « Retour » mène au bon endroit.
 if(t&&!BIB.range([t],shownExerciseLevel()).length){const own=BIB.NIVEAUX.find(([l])=>BIB.range([t],l).length);exLevel=own&&own[0]!==myLevel()?own[0]:"";}
 exTopic=e.topic;activeExercise=id;renderExercises();syncNav();animateContent($("#exerciseDetail"));toPageTop();
}
/* Correction découpée en pas de raisonnement, chacun avec sa figure s'il en a une : l'élève peut en lire un seul,
   puis reprendre la main. */
function correctionSteps(id,e){
 const clean=t=>String(t).replace(/\*\*\d+\.\s*([^*]+)\*\*/g,"**$1**").replace(/(^|\n)\s*\d+\.\s+(?=[A-ZÀ-ÖØ-Þ])/g,"$1"),text=t=>'<div class="solution-narrative">'+exerciseRichText(clean(t))+'</div>';
 const steps=(Array.isArray(e.solutionSteps)?e.solutionSteps:[]).filter(Boolean);
 if(!steps.length)return[text(e.answer||"Correction à compléter.")];
 if(!window.MathEvoFigures?.catalogue.has(id))return steps.map(text);
 const out=[];
 MathEvoFigures.etapes(id,steps).forEach(part=>{
  if(part.html){if(out.length)out[out.length-1]+=part.html;else out.push(part.html);}
  else part.texte.filter(Boolean).forEach(t=>out.push(text(t)));
 });
 return out;
}
/* Page d'un exercice : l'énoncé d'abord, puis l'aide, puis de quoi écrire. */
function renderExercise(id){
 const e=EXERCISES.find(x=>x.id===id);if(!e)return;
 const t=topic(e.topic),list=exercisesOf(e.topic),rank=list.indexOf(e)+1,generic=isGeneric(e),support=supportForExercise(e),ico=window.MathEvoIcon;
 if(!workTimer||workTimer.id!==id)workTimer={id,seconds:0};
 const previousProof=(state.proofReviews||[]).slice().reverse().find(x=>x.exerciseId===id),draft=state.drafts?.[id]||"",hints=e.hints||[],steps=correctionSteps(id,e);
 $("#exerciseDetail").innerHTML='<button class="exercise-back" id="exerciseBack" type="button">← '+esc(t?.title||"Tous les exercices")+'</button>'+
  '<header class="ex-tete"><p class="ex-ou"><span class="difficulty '+e.difficulty.toLowerCase()+'">'+esc(e.difficulty)+'</span><span>'+(generic?esc(t?.title||""):"Exercice "+rank+" sur "+list.length)+'</span>'+(e.kind?'<span>'+esc(e.kind)+'</span>':"")+'</p><h2>'+(generic?"Exercice "+rank:mathText(e.title))+'</h2></header>'+
  '<div class="question-box">'+exerciseRichText(e.question)+'</div>'+
  '<div class="exercise-actions ex-aides"><button class="btn ghost" id="hintBtn" type="button">'+ico("ampoule")+' <span>Un indice</span></button><button class="btn ghost" id="solutionBtn" type="button">'+ico("coche")+' <span>Voir la correction</span></button><button class="btn ghost" id="askTutor" type="button">'+ico("tuteur")+' <span>Demander au tuteur</span></button></div>'+
  '<div id="hintBox" class="hint-box" hidden></div><div id="solutionBox" class="solution-box" hidden></div>'+supportMarkup(e,support)+
  '<div class="ex-travail"><details class="ex-plus" id="draftBox"'+(draft?" open":"")+'><summary>'+ico("crayon")+' Écrire ma démarche</summary><label for="selfAnswer" class="sr">Ta démarche</label><textarea id="selfAnswer" rows="5" placeholder="Pose les étapes de ton raisonnement… Ce brouillon est gardé sur cet appareil.">'+esc(draft)+'</textarea></details>'+
  '<details class="ex-plus exercise-notebook-details"><summary>'+ico("carnet")+' Écrire à la main</summary><div id="exerciseNotebook"></div></details>'+
  '<details class="ex-plus proof-submit-panel"'+(previousProof||proofAttachment?.exerciseId===id?" open":"")+'><summary>'+ico("copie")+' Faire relire ma copie par l’IA <span class="proof-beta">bêta</span></summary><p>Ta copie est retranscrite, tu vérifies le texte, puis il est analysé ligne par ligne. La fiabilité de la lecture et de la correction n’a pas encore été mesurée sur de vraies copies.</p><div class="exam-import-row"><label class="btn secondary exam-file-label" for="proofPhoto">Ajouter une photo</label><input id="proofPhoto" type="file" accept="image/png,image/jpeg,image/webp"><span id="proofPhotoStatus" class="subtle">'+(proofAttachment?.exerciseId===id?esc(proofAttachment.name)+" · prête":"Aucune photo")+'</span></div><button class="btn primary" id="sendProofReview" type="button">Préparer la retranscription</button><small>Réservé à Premium · une photo est envoyée à l’IA dès ce clic ; un texte tapé n’est envoyé qu’après ta confirmation</small><p id="proofStatus" class="subtle" role="status"></p></details></div>'+
  '<div class="panel proof-confirm" id="proofConfirm" hidden></div>'+(previousProof?'<div class="proof-report-card" id="proofReport"></div>':"")+
  '<div class="self-check"><b>Alors, cet exercice ?</b><p>Réponds honnêtement : c’est ce qui choisit la suite de ton parcours.</p><div><button class="rating-btn" type="button" data-score="0">À reprendre</button><button class="rating-btn" type="button" data-score="1">Avec aide</button><button class="rating-btn" type="button" data-score="2">Réussi seul</button></div><div id="exerciseNext" class="tq-suite" hidden></div><div id="errorTypePanel" class="ad-blocker" hidden></div><div id="skillPanel" class="skill-host" hidden></div></div>'+
  '<nav class="chain-nav" aria-label="Navigation dans les exercices du chapitre"><button type="button" class="btn ghost" data-nav="previous">← Précédent</button><button type="button" class="btn ghost" data-nav="theme">Voir le cours</button><button type="button" class="btn ghost" data-nav="next">Suivant →</button></nav>';
 if(previousProof)ADAPT_UI.renderProofReport(adaptiveContext(),$("#proofReport"),previousProof);
 $("#exerciseBack").onclick=()=>{activeExercise=null;renderExercises();syncNav();animateContent($("#exerciseList"));toPageTop();};
 $("#askTutor").onclick=()=>{const text=($("#selfAnswer")?.value||state.drafts?.[id]||"").trim().slice(0,4000);openTutorWithContext(text?"Voici où j'en suis. Dis-moi si mon raisonnement tient, sans donner la correction.":"Aide-moi à démarrer par une question ou un indice, sans dévoiler la correction.",{type:"exercise",topic:e.topic,title:e.title,question:e.question,level:exerciseLevelOf(e),difficulty:e.difficulty,category:e.category,...(text?{draft:text}:{})});};
 $("#proofPhoto").onchange=async event=>{const file=event.target.files?.[0];if(!file)return;if(file.size>8*1024*1024){toast("Photo limitée à 8 Mo.");event.target.value="";return;}try{proofAttachment={exerciseId:id,image:await resizeImage(file),name:file.name};$("#proofPhotoStatus").textContent=file.name+" · prête";}catch(error){proofAttachment=null;toast("Impossible de lire cette photo.");}};
 $("#sendProofReview").onclick=()=>startExerciseProofReview(id);
 proofFlow.render(proofExercise(id));
 renderNotebook("exerciseNotebook","exercise:"+id);
 $("#selfAnswer").addEventListener("input",()=>{state.drafts=state.drafts||{};state.drafts[id]=$("#selfAnswer").value;persistSoon();});
 const near=step=>{for(let i=rank-1+step;i>=0&&i<list.length;i+=step)if(!lockedExercise(list[i]))return list[i].id;return null;},go=(key,target)=>{const b=$('#exerciseDetail [data-nav="'+key+'"]');b.disabled=!target;b.onclick=()=>target&&openExercise(target);};
 go("previous",near(-1));go("next",near(1));$('#exerciseDetail [data-nav="theme"]').onclick=()=>openThemePage(e.topic,"course");
 const supportHost=$("#exerciseDetail .ad-support-method");if(supportHost)typesetExercise(supportHost);
 let shown=0,armed=false;
 $("#hintBtn").onclick=()=>{
  if(shown>=hints.length){toast("Tous les indices sont déjà affichés.");return;}
  if(support?.confirmHint&&!shown&&!armed){armed=true;toast("Cherche encore un peu. Clique à nouveau pour afficher l'indice.");return;}
  markAssisted(id,"hint");const box=$("#hintBox"),line=document.createElement("div");box.hidden=false;line.className="ex-indice";
  line.innerHTML='<b>Indice '+(shown+1)+'/'+hints.length+'</b>'+exerciseRichText(hints[shown++]);box.append(line);typesetExercise(line);
  $("#hintBtn span").textContent=shown<hints.length?"Un autre indice":"Indices affichés";$("#hintBtn").disabled=shown>=hints.length;
 };
 $("#solutionBtn").onclick=()=>{
  const box=$("#solutionBox");markAssisted(id,"solution");box.hidden=false;$("#solutionBtn").disabled=true;
  box.innerHTML='<div class="solution-heading"><span>'+ico("coche")+'</span><div><b>Correction</b><small id="solutionRank"></small></div><button type="button" class="text-btn" data-tout>Tout afficher</button></div><div class="solution-content">'+steps.map(s=>'<div class="sol-pas" hidden>'+s+'</div>').join("")+'</div><div class="sol-suite"><button type="button" class="btn primary" data-pas>Étape suivante</button><span>Essaie de continuer seul avant d’avancer.</span></div><div class="sol-fin" hidden><p class="check-note">'+mathText(e.check||"Vérifie que chaque implication est justifiée.")+'</p><label class="ad-finished"><input type="checkbox" id="finishedFirst"'+(assistFor(id).finishedFirst?" checked":"")+'> J’avais terminé ma démarche avant d’ouvrir cette correction</label></div>';
  const parts=[...box.querySelectorAll(".sol-pas")];let seen=0;
  const reveal=until=>{
   while(seen<Math.min(until,parts.length)){const part=parts[seen++];part.hidden=false;typesetExercise(part);}
   const all=seen>=parts.length;$("#solutionRank").textContent=parts.length>1?"Étape "+seen+" sur "+parts.length:"Avec les justifications nécessaires";
   box.querySelector("[data-tout]").hidden=box.querySelector(".sol-suite").hidden=all;
   if(all&&box.querySelector(".sol-fin").hidden){box.querySelector(".sol-fin").hidden=false;typesetExercise(box.querySelector(".check-note"));}
  };
  reveal(1);
  box.querySelector("[data-pas]").onclick=()=>{reveal(seen+1);parts[seen-1].scrollIntoView({block:"nearest",behavior:window.MathEvoPrefs.scrollBehavior()});};
  box.querySelector("[data-tout]").onclick=()=>reveal(parts.length);
  $("#finishedFirst").onchange=event=>{state.assist[id]={...assistFor(id),finishedFirst:event.target.checked};persistStudyState();};
 };
 $$(".rating-btn").forEach(button=>button.onclick=()=>recordAttempt(e,+button.dataset.score));
 typesetExercise($("#exerciseDetail .question-box"));typesetExercise($("#exerciseDetail h2"));
}
/* Après l'évaluation : l'exercice suivant du chapitre qui n'est pas encore réussi. */
function offerNextExercise(e){
 const host=$("#exerciseNext"),list=exercisesOf(e.topic),from=list.indexOf(e);if(!host)return;
 const order=[...list.slice(from+1),...list.slice(0,from)],next=order.find(x=>!state.solved.includes(x.id)&&!lockedExercise(x));
 host.hidden=false;host.innerHTML=(next?'<button type="button" class="btn primary" data-suite>Exercice suivant →</button>':"")+'<button type="button" class="btn ghost" data-chapitre>Revenir au chapitre</button>';
 if(next)host.querySelector("[data-suite]").onclick=()=>openExercise(next.id);
 host.querySelector("[data-chapitre]").onclick=()=>openThemePage(e.topic,"practice");
}
document.addEventListener("maths2:content-language",()=>renderExercises());
function recordAttempt(e,rating){
 const help=assistFor(e.id),assisted=help.hints>0||(help.solution&&!help.finishedFirst);
 const score=rating===2&&assisted?1:rating;
 if(adaptiveOn()){const a=state.attempts[e.topic]||{independent:0,total:0,lastScore:0};a.total++;a.lastScore=score/2;a.history=Array.isArray(a.history)?a.history:[];a.history.push({score:score/2,at:Date.now(),exerciseId:e.id});if(a.history.length>20)a.history.shift();if(score===2)a.independent++;else a.independent=0;state.attempts[e.topic]=a;}
 const newlySolved=score===2&&!state.solved.includes(e.id);
 if(newlySolved)state.solved.push(e.id);
 if(score===2)countToday();
 if(score===2&&state.proofPriorities?.[e.topic])state.proofPriorities[e.topic].active=false;
 const durationSec=workTimer&&workTimer.id===e.id?workTimer.seconds:undefined;workTimer=null;
 recordEvidence({topic:e.topic,itemId:e.id,score:score/2,hintLevel:help.hints,assisted,difficulty:e.difficulty,source:"exercise",durationSec});
 const recorded=adaptiveOn()?state.adaptive.events[state.adaptive.events.length-1]:null;
 delete state.assist[e.id];save();
 $$(".rating-btn").forEach(button=>{button.disabled=true;button.classList.toggle("choisi",+button.dataset.score===score);});
 offerNextExercise(e);PARCOURS.rafraichis(e.topic);
 if(score<2&&recorded)ADAPT_UI.askErrorTypes(adaptiveContext(),$("#errorTypePanel"),types=>{recorded.errorTags=types;save();});
 const skillHost=$("#skillPanel");
 if(skillHost&&SKILLS.has(e.topic)){
  if(score===2)skillsUI.check(skillHost,e.topic,(correct,error)=>{if(!correct)downgradeSuccess(e,recorded,error,newlySolved);});
  else{skillHost.hidden=false;skillHost.innerHTML='<button type="button" class="btn secondary" data-diagnose>Trouver ce qui bloque (quelques questions)</button>';skillHost.querySelector("[data-diagnose]").onclick=()=>skillsUI.diagnose(skillHost,e.topic);}
 }
 toast(rating===2&&score===1?"Enregistré comme « avec aide » : un indice ou la correction a été consulté.":score===2?"Réussite enregistrée. Continue à consolider !":"Tentative enregistrée : la notion reviendra dans ton parcours.");
}
function scheduleReview(id,quality=1,notify=true,persist=true){
 const previous=state.reviews[id]||{interval:0,repetitions:0};
 let days;
 if(quality<=1)days=1;
 else if(quality===2)days=Math.max(3,Math.round((previous.interval||1)*1.5));
 else days=Math.max(7,Math.round((previous.interval||3)*2.2));
 const repetitions=quality<=1?0:(previous.repetitions||0)+1;
 state.reviews[id]={due:Date.now()+days*86400000,interval:days,repetitions,lastQuality:quality,reviewedOn:new Date().toDateString()};
 if(persist)save();if(notify)toast("Révision reprogrammée dans "+nb(days,"jour","jours")+".");
}

// Rang tiré du niveau de maîtrise ; les anciens scores ne servent que si le profil adaptatif est désactivé.
function topicDiagnosticScore(id){
 if(adaptiveOn())return {unassessed:null,emerging:.2,developing:.55,proficient:.8,secure:1}[ADAPT.estimate(state.adaptive,id).level];
 const a=state.attempts?.[id];if(a&&Number.isFinite(a.lastScore))return Math.max(0,Math.min(1,a.lastScore));const v=state.diagnostic?.scores?.[id];return Number.isFinite(v)?v/2:null}
function topicPriority(id){const v=topicDiagnosticScore(id);const a=state.attempts?.[id];return (v===null?0.62:v)-Math.min(.18,(a?.total||0)*.015)}
function diagnosticExercises(){const eligible=(isCollege()?TOPICS.filter(t=>t.level===COLLEGE):TOPICS.filter(t=>t.level==="L1"||t.level==="Terminale").sort((a,b)=>a.id.localeCompare(b.id))),chosen=[];for(const t of eligible){const e=EXERCISES.filter(x=>x.topic===t.id).sort((a,b)=>String(a.id).localeCompare(String(b.id)))[0];if(e)chosen.push({topic:t,exercise:e});if(chosen.length>=8)break}return chosen}
function renderDiagnosticPanel(){
 const host=$("#diagnosticPanel");if(!host)return;const items=diagnosticExercises(),done=!!state.diagnostic?.completedAt,scores=state.diagnostic?.scores||{};
 const gauges=TOPICS.filter(t=>topicDiagnosticScore(t.id)!==null).sort((a,b)=>topicPriority(a.id)-topicPriority(b.id));
 const bars=gauges.map(t=>{const level=adaptiveOn()?ADAPT.estimate(state.adaptive,t.id).level:null,pct=Math.round(topicDiagnosticScore(t.id)*100);return '<div class="diagnostic-gauge"><div><b>'+esc(t.title)+'</b>'+(level?'<span class="ad-chip ad-'+level+'">'+esc(ADAPT.MASTERY_LABELS[level])+'</span>':'<strong>'+pct+'%</strong>')+'</div>'+(level?'':'<span><i style="width:'+pct+'%"></i></span>')+'<small>'+esc(t.category)+' · '+esc(courseLevelOf(t))+'</small></div>'}).join("");
 if(done){host.innerHTML='<div class="diagnostic-summary"><div><b>Évaluation initiale terminée</b><p>Le même parcours de référence est proposé à tous. Tes résultats priorisent les entraînements suivants.</p></div><button class="btn ghost" id="diagnosticRestart" type="button">Refaire le diagnostic</button></div><div class="diagnostic-gauges">'+(bars||'<p class="subtle">Aucun résultat.</p>')+'</div><p class="diagnostic-disclaimer">Niveaux indicatifs fondés sur tes auto-évaluations et tes tentatives, pas sur une note certifiée.</p>';$("#diagnosticRestart").onclick=()=>{state.diagnostic=null;save();renderProgress()};return}
 host.innerHTML='<div class="diagnostic-intro"><div><b>Évalue ton niveau de départ</b><p>Un mini-parcours commun de '+items.length+' exercices permet de repérer les notions à travailler. Fais chaque exercice, puis indique ton autonomie.</p></div><button class="btn primary" id="diagnosticStart" type="button">Commencer</button></div><div class="diagnostic-gauges">'+(bars||'<p class="subtle">Les jauges apparaîtront après tes premières évaluations.</p>')+'</div><div id="diagnosticQuestions" hidden></div>';
 $("#diagnosticStart").onclick=()=>{const q=$("#diagnosticQuestions");q.hidden=false;q.innerHTML=items.map((x,i)=>'<article class="diagnostic-question"><div class="eyebrow">EXERCICE '+(i+1)+' / '+items.length+'</div><h4>'+esc(x.exercise.title)+'</h4><p>'+esc(x.topic.title)+'</p><div class="diagnostic-question-text">'+exerciseRichText(x.exercise.question)+'</div><div class="diagnostic-ratings"><span>Ton niveau après avoir essayé :</span><button type="button" data-diagnostic-topic="'+esc(x.topic.id)+'" data-diagnostic-score="0">À reprendre</button><button type="button" data-diagnostic-topic="'+esc(x.topic.id)+'" data-diagnostic-score="1">Avec aide</button><button type="button" data-diagnostic-topic="'+esc(x.topic.id)+'" data-diagnostic-score="2">Réussi seul</button></div></article>').join("")+'<button class="btn primary" id="diagnosticFinish" type="button" disabled>Enregistrer mon diagnostic</button>';typeset(q);
 q.querySelectorAll("[data-diagnostic-score]").forEach(b=>b.onclick=()=>{b.parentElement.querySelectorAll("button").forEach(x=>{x.classList.remove("selected");x.removeAttribute("aria-pressed")});b.classList.add("selected");b.setAttribute("aria-pressed","true");$("#diagnosticFinish").disabled=q.querySelectorAll('[data-diagnostic-score][aria-pressed="true"]').length!==items.length});
 $("#diagnosticFinish").onclick=()=>{const result={};q.querySelectorAll('[data-diagnostic-score][aria-pressed="true"]').forEach(b=>result[b.dataset.diagnosticTopic]=Number(b.dataset.diagnosticScore));state.diagnostic={completedAt:Date.now(),scores:result,version:1};items.forEach(x=>{const value=result[x.topic.id];if(value!==undefined)recordEvidence({topic:x.topic.id,itemId:x.exercise.id,score:value/2,difficulty:x.exercise.difficulty,source:"diagnostic"});});save();renderProgress();toast("Diagnostic enregistré. Tes exercices sont priorisés.")};
 };
}
function startIntelligentExam(){chatImage=null;if(!canUsePremiumAI("Les examens blancs intelligents"))return;const level=$("#examLevel")?.value||"L1",category=$("#examCategory")?.value||"Mixte",duration=Number($("#examDuration")?.value||60);const prompt='Crée un examen blanc de mathématiques de niveau '+level+(isCourseTheme(category)?', portant uniquement sur le thème « '+category+' »':', domaine '+category)+', durée '+duration+' minutes.'+examProgramme(level)+' Énonce un sujet original, clair, autonome, cohérent, d’une longueur compatible avec 2 pages maximum, avec plusieurs exercices progressifs et un barème total sur 20. Décris les compétences évaluées. Ne donne pas le corrigé. Adapte les notions au niveau de maîtrise estimé : '+JSON.stringify(adaptiveOn()?Object.fromEntries(ADAPT.overview(state.adaptive,TOPICS).filter(x=>x.mastery.level!=="unassessed").map(x=>[x.topic.id,ADAPT.MASTERY_LABELS[x.mastery.level]])):{})+'.';activeMode="exam";activeTutorContext={type:"intelligent_exam",level,category,duration};$$(".mode").forEach(b=>b.classList.toggle("active",b.dataset.mode==="exam"));$("#chatInput").value=prompt;go("tutor");sendChat()}
function submitIntelligentExam(){chatImage=null;if(!canUsePremiumAI("La correction des examens"))return;const answer=$("#examAnswer")?.value.trim()||state.examDraft||"";if(!answer){toast("Rédige ta copie ou joins une photo avant de demander la correction.");return}activeMode="exam";activeTutorContext={type:"intelligent_exam_correction",level:$("#examLevel")?.value||state.activeExam?.level||"L1",category:$("#examCategory")?.value||"Mixte",subject:examSubjectText()};$$(".mode").forEach(b=>b.classList.toggle("active",b.dataset.mode==="exam"));$("#chatInput").value="Voici ma copie. Corrige-la par rapport au sujet actif : "+(activeTutorContext.subject||"sujet à préciser")+". Donne un barème détaillé sur 20, attribue les points question par question, distingue les erreurs de calcul, de méthode et de rigueur, signale la première erreur qui fait perdre des points, puis donne les corrections et les trois priorités pour progresser.\n\n"+answer;
 // Les pages du sujet importé partent avec la copie : l'IA corrige d'après l'énoncé réel.
 (hasSubjectPages()?subjectSheet():Promise.resolve(null)).then(image=>{chatImage=image;go("tutor");sendChat();}).catch(()=>{go("tutor");sendChat();});}
function renderPremiumStudyPlan(){
 const host=$("#premiumStudyPlan");if(!host)return;
 if(window.Maths2Account?.isPremium!==true){
  host.innerHTML='<div class="premium-study-locked"><span>✦</span><div><b>Ton diagnostic pédagogique approfondi</b><p>Premium analyse tes tentatives, repère les notions fragiles et te propose les prochaines priorités de travail.</p></div><button class="btn primary" id="premiumStudyUnlock" type="button">Découvrir Premium</button></div>';
  $("#premiumStudyUnlock")?.addEventListener("click",showPremium);
  return;
 }
 // Mêmes données que le tableau de bord : le profil adaptatif.
 if(!adaptiveOn()){host.innerHTML='<p class="subtle">Active le profil adaptatif sur la vue d’ensemble pour afficher ce plan.</p>';return;}
 const rows=ADAPT.overview(state.adaptive,TOPICS),worked=rows.filter(x=>x.mastery.level!=="unassessed");
 const rank={emerging:0,developing:1,unassessed:2,proficient:3,secure:4},scope=new Set(ADAPT.scopeForLevel(TOPICS,state.adaptive.level));
 const priorities=rows.filter(x=>!["proficient","secure"].includes(x.mastery.level)&&(x.mastery.level!=="unassessed"||scope.has(x.topic.id))).sort((a,b)=>rank[a.mastery.level]-rank[b.mastery.level]).slice(0,3);
 const acquired=rows.filter(x=>["proficient","secure"].includes(x.mastery.level)).length,due=dueTopics().length;
 const priorityMarkup=priorities.map((x,i)=>'<div class="premium-priority"><span class="premium-priority-number">'+(i+1)+'</span><div><b>'+esc(x.topic.title)+'</b><small>'+esc(ADAPT.describeEvidence(x.mastery))+'</small><small>'+esc(ADAPT.nextStep(x.mastery))+'</small></div><strong>'+esc(ADAPT.MASTERY_LABELS[x.mastery.level])+'</strong></div>').join("");
 host.innerHTML='<div class="premium-study-metrics"><div><small>Notions évaluées</small><b>'+worked.length+'/'+TOPICS.length+'</b></div><div><small>Notions acquises</small><b>'+acquired+'</b></div><div><small>Notions à réviser</small><b>'+due+'</b></div></div><div class="premium-study-body"><div><div class="eyebrow">TES PRIORITÉS</div><h3>Où concentrer tes efforts</h3>'+(priorityMarkup||'<p class="subtle">Aucune priorité pour le moment.</p>')+'</div></div><p class="premium-study-footnote">Calculé à partir des mêmes preuves que ton tableau de bord.</p>';
}
function renderProgress(){
 window.MathEvoProgression?.render();renderDiagnosticPanel();
 const pct=Math.round(100*TOPICS.filter(t=>mastered(t.id)).length/TOPICS.length);$("#bigProgress").textContent=pct+"%";$("#bigProgressBar").style.width=pct+"%";$("#pSolved").textContent=state.solved.length;$("#pSessions").textContent=state.sessions;$("#pReviews").textContent=state.reviewCount;
 ADAPT_UI.renderMasteryList(adaptiveContext());
 renderPremiumStudyPlan();
}
/* Une formule trop large pour la carte est réduite à la largeur disponible : elle ne sort jamais du cadre. */
function fitCardMath(){
 $$("#reviewCard .flashcard-face strong").forEach(box=>box.querySelectorAll("mjx-container").forEach(math=>{
  math.style.fontSize="";
  const width=math.scrollWidth,room=box.clientWidth;
  if(room&&width>room)math.style.fontSize=Math.floor(1000*room/width)/10+"%";
 }));
}
window.addEventListener("resize",()=>fitCardMath());
const reviewCardKey=card=>String(card.topic)+"::"+String(card.front||"")+"::"+String(card.back||"");
function scheduleCardReview(card,quality){
 state.cardReviews=state.cardReviews||{};
 const key=reviewCardKey(card),previous=state.cardReviews[key]||{interval:0,repetitions:0};
 const days=quality<=1?1:quality===2?Math.max(3,Math.round((previous.interval||1)*1.5)):Math.max(7,Math.round((previous.interval||3)*2.2));
 state.cardReviews[key]={due:Date.now()+days*86400000,interval:days,repetitions:quality<=1?0:(previous.repetitions||0)+1,lastQuality:quality,topic:card.topic};
}
function fallbackReviewCard(t){
 return {topic:t.id,front:t.title,back:t.definitions?.[0]?.[1]||t.summary||"Revois les idées essentielles de ce chapitre."};
}
/* Révisions : sur quoi porte la séance (niveau, puis tout le programme, un domaine ou un chapitre). */
let reviewScope={level:"",domaine:"",topic:""},reviewMarks=[];
const nb=(n,un,des)=>n+" "+(n>1?des:un);
const reviewLevel=()=>reviewScope.level||myLevel()||"";
const reviewGroups=()=>reviewLevel()?BIB.range(TOPICS,reviewLevel(),window.MathEvoVignettes.noms):[];
function reviewTopics(){const {domaine,topic:id}=reviewScope;return reviewGroups().filter(g=>!domaine||g[0]===domaine).flatMap(g=>g[1]).filter(t=>!id||t.id===id);}
const reviewAdvance=()=>{$("#reviewAvance i").style.width=100*reviewIndex/Math.max(1,reviewQueue.length)+"%";};
const dueCards=()=>FLASHCARDS.filter(card=>(state.cardReviews||{})[reviewCardKey(card)]?.due<=Date.now());
function automatismPool(ids){
 const short=window.MathEvoPrefs.get().language==="fr"?(window.AUTOMATISMES||[]).filter(q=>ids.has(q.topic)):[];
 return short.length?short:EXERCISES.filter(e=>ids.has(e.topic)&&e.difficulty!=="Avancé");
}
function renderReviewStart(){
 activeReviewMode=null;reviewQueue=[];reviewIndex=0;reviewFlipped=false;
 $("#reviewStart").hidden=false;$("#reviewSession").hidden=true;$("#view-review").dataset.mode="";
 const ids=new Set(reviewTopics().map(t=>t.id)),connues=new Set((window.MathEvoEntrainement?.skills||[]).map(s=>s.id));
 window.MathEvoRevisions.render($("#reviewStart"),{
  niveau:reviewLevel(),groupes:reviewGroups(),portee:reviewScope,
  erreurs:window.MathEvoCarnet.aReprendre(trainingState()).filter(e=>connues.has(e.id)).length,cartes:dueCards().length,
  chapitres:ADAPT.reviewPlan(state.reviews,TOPICS,Date.now(),7).due.map(x=>x.topic),
  nombres:{automatismes:automatismPool(ids).length,memorisation:FLASHCARDS.filter(c=>ids.has(c.topic)).length,comprehension:reviewTopics().filter(t=>SKILLS.has(t.id)).length},
  choisitNiveau:level=>{reviewScope={level,domaine:"",topic:""};renderReviewStart();},
  choisitPortee:(domaine,id)=>{reviewScope={...reviewScope,domaine,topic:id};renderReviewStart();$("#reviewPortee")?.focus();},
  lance:startReviewMode,cartesDues:()=>startReviewMode("cartes"),ouvre:id=>openThemePage(id,"practice"),
  carnet:()=>{go("training");window.MathEvoTraining.showCarnet();}
 });
 syncNav();
}
function startReviewMode(mode){
 activeReviewMode=mode;
 $("#reviewStart").hidden=true;$("#reviewSession").hidden=false;$("#view-review").dataset.mode="seance";$("#reviewAvance").hidden=mode==="comprehension";window.scrollTo({top:0,behavior:"instant"});
 if(mode==="memorisation"||mode==="cartes")startReview(mode==="cartes");else if(mode==="comprehension")startComprehensionReview();else startAutomatismReview();
}
function startComprehensionReview(){
 const host=$("#reviewCard");
 const started=skillsUI.practice(host,reviewTopics().map(t=>t.id),(right,total)=>{state.sessions++;state.reviewCount+=total;save();host.innerHTML='<div class="skill-card"><div class="eyebrow">SÉANCE TERMINÉE</div><h3>'+nb(right,"réponse juste","réponses justes")+' sur '+total+'</h3><p class="subtle">Les questions manquées reviendront en premier la prochaine fois.</p><button type="button" class="btn primary" data-review-done>Terminer</button></div>';host.querySelector("[data-review-done]").onclick=()=>renderReviewStart();});
 if(!started){toast("Aucune question de compréhension à ce niveau pour le moment.");renderReviewStart();}
}
function startReview(onlyDue){
 state.cardReviews=state.cardReviews||{};
 const ids=new Set(reviewTopics().map(t=>t.id)),now=Date.now(),seen=new Set(),pool=[];
 const add=card=>{const key=reviewCardKey(card);if(!seen.has(key)){seen.add(key);pool.push(card)}};
 if(onlyDue)dueCards().forEach(add); // toutes les cartes programmées, quel que soit le chapitre choisi
 FLASHCARDS.filter(card=>ids.has(card.topic)&&state.cardReviews[reviewCardKey(card)]?.due<=now).forEach(add);
 if(!pool.length)FLASHCARDS.filter(card=>ids.has(card.topic)&&!state.cardReviews[reviewCardKey(card)]).forEach(add);
 if(!pool.length)FLASHCARDS.filter(card=>ids.has(card.topic)).sort((a,b)=>(state.cardReviews[reviewCardKey(a)]?.due||0)-(state.cardReviews[reviewCardKey(b)]?.due||0)).forEach(add);
 if(!pool.length)reviewTopics().forEach(t=>add(fallbackReviewCard(t)));
 reviewQueue=pool.slice(0,15).map(card=>({card,topic:card.topic,key:reviewCardKey(card)}));
 reviewIndex=0;reviewFlipped=false;
 if(!reviewQueue.length){toast("Aucune carte disponible pour ce niveau.");renderReviewStart();return;}
 reviewMarks=[];renderReviewCard();
}
function startAutomatismReview(){
 const ids=new Set(reviewTopics().map(t=>t.id));
 const pool=automatismPool(ids);
 // Questions courtes : tirage au sort à chaque séance. Exercices : du plus simple au plus difficile.
 const rank=e=>e.difficulty?({Facile:0,"Intermédiaire":1}[e.difficulty]??2):Math.random();
 reviewQueue=pool.map(exercise=>[rank(exercise),exercise]).sort((a,b)=>a[0]-b[0]).slice(0,15).map(([,exercise])=>({exercise,topic:exercise.topic}));
 reviewIndex=0;reviewFlipped=false;
 if(!reviewQueue.length){toast("Aucune question d’automatisme disponible à ce niveau.");renderReviewStart();return;}
 reviewMarks=[];renderAutomatismCard();
}
function renderAutomatismCard(){
 reviewAdvance();
 const entry=reviewQueue[reviewIndex];
 if(!entry){finishReview(["À retravailler","Presque acquis","Acquis"],renderAutomatismCard);return;}
 const e=entry.exercise,t=topic(entry.topic);
 $("#reviewCard").innerHTML='<div class="review-counter"><span>AUTOMATISMES · QUESTION '+(reviewIndex+1)+' / '+reviewQueue.length+'</span> · <span>'+esc(t?.title||"")+'</span></div><div class="question-box">'+exerciseRichText(e.question)+'</div><button class="btn primary" id="showAutoAnswer">Afficher la correction</button><div class="solution-box review-auto-solution" id="autoAnswer" hidden><div class="solution-heading"><span>✓</span><div><b>Correction</b><small>'+(e.difficulty?"Solution détaillée":"Réponse")+'</small></div></div><div class="solution-content">'+exerciseRichText(e.answer||"Correction à compléter.")+(window.MathEvoFigures?.toutes(e.id)||"")+'</div></div><p class="subtle center" id="autoPrompt">Cherche la réponse mentalement ou sur une feuille avant de révéler la correction.</p><div class="review-rating" id="autoRating" hidden><button data-quality="1">À retravailler</button><button data-quality="2">Presque acquis</button><button data-quality="3">Acquis</button></div>';
 $("#showAutoAnswer").onclick=()=>{$("#autoAnswer").hidden=false;$("#autoRating").hidden=false;$("#showAutoAnswer").hidden=true;$("#autoPrompt").textContent="Évalue honnêtement ta maîtrise pour adapter les prochaines révisions.";typeset($("#reviewCard"));};
 $$("#reviewCard [data-quality]").forEach(b=>b.onclick=()=>{const quality=+b.dataset.quality;recordEvidence({topic:entry.topic,itemId:"auto:"+e.id,score:(quality-1)/2,source:"recall"});reviewMarks.push(quality);state.reviewCount++;reviewIndex++;save();renderAutomatismCard();});
 typeset($("#reviewCard"));
}
/* Bilan d'une séance d'automatismes ou de cartes ; « Refaire » relance seulement ce qui n'était pas su. */
function finishReview(libelles,suite){
 state.sessions++;save();
 const notes=reviewMarks,manquees=reviewQueue.filter((_,i)=>notes[i]<3);
 window.MathEvoRevisions.bilan($("#reviewCard"),{notes,libelles,fin:()=>renderReviewStart(),refaire:()=>{reviewQueue=manquees;reviewIndex=0;reviewFlipped=false;reviewMarks=[];suite();}});
}
function renderReviewCard(){
 reviewAdvance();
 const entry=reviewQueue[reviewIndex];
 if(!entry){finishReview(["Difficile","Moyen","Facile"],renderReviewCard);return;}
 const card=entry.card||entry,t=topic(entry.topic||card.topic);
 if(!t){renderReviewStart();return;}
 $("#reviewCard").innerHTML='<div class="review-counter"><span>MÉMORISATION · CARTE '+(reviewIndex+1)+' / '+reviewQueue.length+'</span> · <span>'+esc(t.title)+'</span></div><button class="flashcard" id="flipCard" type="button" aria-label="Retourner la carte"><span class="flashcard-inner"><span class="flashcard-face flashcard-front"><small>RAPPEL ACTIF</small><strong>'+esc(card.front||t.title)+'</strong><span>Clique pour retourner la carte</span></span><span class="flashcard-face flashcard-back"><small>RÉPONSE</small><strong>'+esc(card.back||t.summary||"Réponse à compléter.")+'</strong><span>Clique pour revoir la question</span></span></span></button><p class="subtle center flashcard-prompt">Essaie de retrouver la réponse avant de retourner la carte.</p><div class="review-rating" '+(reviewFlipped?"":"hidden")+'><button data-quality="1">Difficile</button><button data-quality="2">Moyen</button><button data-quality="3">Facile</button></div>';
 const flip=$("#flipCard");
 if(reviewFlipped)flip.classList.add("flipped");
 flip.onclick=()=>{reviewFlipped=!reviewFlipped;flip.classList.toggle("flipped",reviewFlipped);$("#reviewCard .review-rating").hidden=!reviewFlipped;$("#reviewCard .flashcard-prompt").textContent=reviewFlipped?"Voici la réponse. Évalue ton rappel.":"Essaie de retrouver la réponse avant de retourner la carte.";typeset($("#reviewCard")).then(fitCardMath);};
 $$("#reviewCard [data-quality]").forEach(b=>b.onclick=()=>{
  const quality=+b.dataset.quality;scheduleCardReview(card,quality);recordEvidence({topic:entry.topic||card.topic,itemId:"card:"+String(card.front||"").slice(0,80),score:(quality-1)/2,source:"recall"});
  reviewMarks.push(quality);state.reviewCount++;reviewIndex++;reviewFlipped=false;save();renderReviewCard();
 });
 typeset($("#reviewCard")).then(fitCardMath);
}

function renderTutorMessage(text,role){
 const div=document.createElement("div");div.className="chat-message "+role;
 const avatar=document.createElement("span");avatar.className="chat-message-avatar";avatar.textContent=role==="user"?"T":"✳";
 const body=document.createElement("div");body.className="chat-message-body";
 const name=document.createElement("b");name.className="chat-message-name";name.textContent=role==="user"?"TOI":"MATHEVO";
 const content=document.createElement("div");content.className="chat-message-content";content.innerHTML=richText(text);div.rawText=text;
 body.append(name,content);div.append(avatar,body);return div;
}
function scrollChatToBottom(){
 const host=$("#chat");requestAnimationFrame(()=>host.scrollTo({top:host.scrollHeight,behavior:window.MathEvoPrefs.scrollBehavior()}));
}
function addChat(role,text,options){
 const entry={role,text,...options};
 chatHistory.push(entry);const host=$("#chat");
 if(host.querySelector(".chat-welcome"))host.innerHTML="";
 const message=renderTutorMessage(text,role);host.append(message);
 typeset(message);scrollChatToBottom();
 return {entry,node:message};
}
function showTutorProblem(problem,retry){
 const host=$("#chat");
 host.querySelector(".chat-problem")?.remove();
 if(host.querySelector(".chat-welcome"))host.innerHTML="";
 const card=document.createElement("div");card.className="chat-problem";card.setAttribute("role","alert");
 card.dataset.problem=problem.key;
 card.innerHTML='<b>'+esc(problem.title)+'</b><p>'+esc(problem.message)+'</p>'+(problem.serviceText?'<p class="subtle">Message du service : '+esc(problem.serviceText)+'</p>':'')+
  '<div class="skill-actions">'+(problem.action==="account"?'<button type="button" class="btn primary" data-problem-account>Ouvrir mon compte</button>':'')+(retry&&problem.action?'<button type="button" class="btn ghost" data-problem-retry>Réessayer</button>':'')+'</div>'+
  (problem.detail?'<details><summary>Détail technique</summary><small>'+esc(problem.detail)+'</small></details>':'');
 host.append(card);
 const account=card.querySelector("[data-problem-account]");if(account)account.onclick=()=>$("#accountOpen")?.click();
 const again=card.querySelector("[data-problem-retry]");if(again)again.onclick=()=>sendChat();
 scrollChatToBottom();
}
function renderTutorContext(){
 const host=$("#tutorContext");if(!host)return;
 const context=activeTutorContext;
 if(!context||isolatedRequest(context)){host.hidden=true;host.innerHTML="";return;}
 host.hidden=false;
 const kind=context.type==="exercise"?"Exercice joint":context.type==="subject"?"Sujet joint":context.type==="course"?"Cours joint":"Contexte joint";
 host.innerHTML='<div class="tutor-context-head"><div><b>'+kind+' : '+esc(context.title||context.topic||"")+'</b><small>'+esc([context.level,context.difficulty,context.draft?"ta démarche est incluse":""].filter(Boolean).join(" · "))+'</small></div><button type="button" class="text-btn" data-context-remove>Retirer</button></div>'+(context.question?'<details><summary>Voir l’énoncé transmis</summary><div class="tutor-context-body">'+exerciseRichText(context.question)+'</div></details>':'');
 host.querySelector("[data-context-remove]").onclick=()=>{activeTutorContext=null;renderTutorContext();};
 typesetExercise(host);
}
function renderTutorGate(){
 const host=$("#tutorGate");if(!host)return;
 const locked=!DEMO_TUTOR&&!premiumNow();
 host.hidden=!locked;
 $("#view-tutor")?.classList.toggle("tutor-locked",locked);
 if(!locked)return;
 host.innerHTML='<div class="paywall"><span class="paywall-badge">✦ PREMIUM</span><h3>Débloque le tuteur IA</h3><p>Il t’aide à construire ton raisonnement, corrige tes copies et prépare tes colles.</p><ul><li>Tuteur guidé, question après question</li><li>MathEvo Proof : ta démonstration analysée ligne par ligne</li><li>Sujets d’examen et de colle créés pour toi</li><li>Correction de copies photographiées</li></ul><button type="button" class="btn primary" data-offers data-trial-label="Essayer 7 jours gratuits">Découvrir Premium</button><small>Les cours, exercices, diagnostics et révisions restent gratuits.</small></div>';
 window.Maths2Account?.decorateOffers?.();
}
// Sous la réponse : verdict résultat / raisonnement, contrôles numériques, vérification de compréhension.
function appendTutorEvidence(node,parsed,context,question,solution){
 const body=node.querySelector(".chat-message-body");
 const add=(className,html)=>{const box=document.createElement("div");box.className=className;box.innerHTML=html;body.append(box);return box;};
 if(parsed.verdict){
  const v=parsed.verdict;
  add("tutor-verdict "+(v.complete?"is-complete":"is-open"),'<b>Résultat : '+esc(v.result)+' · Raisonnement : '+esc(v.reasoning)+'</b><span>'+(v.complete?"Raisonnement jugé valide par l’IA. Vérifie que tu sais le refaire sans aide.":"Exercice pas encore terminé : le raisonnement compte autant que le résultat.")+'</span>');
 }
 if(parsed.checks.length){
  const compile=window.MathEvoLabMath?.compile;
  const marks={ok:["✓","concorde"],contradiction:["✗","CONTRADICTION"],unknown:["?","non vérifié"]};
  add("tutor-checks",'<b>Contrôle numérique des calculs annoncés</b><ul>'+parsed.checks.map(check=>{const r=TOOLS.runCheck(check,compile);return '<li class="check-'+r.status+'"><i aria-hidden="true">'+marks[r.status][0]+'</i><div><code>'+esc(r.label)+'</code><small>'+marks[r.status][1]+' · '+esc(r.note)+'</small></div></li>';}).join("")+'</ul><small>Un contrôle numérique n’est pas une démonstration, et le reste de la réponse n’est pas vérifié. En cas de contradiction, ne te fie pas à ce calcul.</small>');
 }
 add("tutor-caveat",'<small>L’IA peut se tromper : vérifie les hypothèses et les calculs avec ton cours.</small>');
 const chapter=TUTOR.findTopic(TOPICS,context,question)?.id;
 if(solution&&chapter&&SKILLS.has(chapter)){
  const host=add("skill-host",'<button type="button" class="btn secondary" data-understand>Vérifier que j’ai compris</button>');
  host.querySelector("button").onclick=()=>skillsUI.check(host,chapter,()=>{});
 }
}
function showTutorTyping(){
 const host=$("#chat"),row=document.createElement("div");row.className="chat-message assistant chat-typing";row.id="chatTyping";
 const avatar=document.createElement("span");avatar.className="chat-message-avatar";avatar.textContent="✳";
 const body=document.createElement("div");body.className="chat-message-body";
 const name=document.createElement("b");name.className="chat-message-name";name.textContent="MATHEVO";
 const dots=document.createElement("div");dots.className="typing-dots";dots.innerHTML="<i></i><i></i><i></i>";
 body.append(name,dots);row.append(avatar,body);host.append(row);scrollChatToBottom();
}
/* Requête de MathEvo Proof : hors du fil de discussion, sans historique. */
async function requestProof({context,text,image}){
 const endpoint=window.MATHS4_AI_ENDPOINT;if(!endpoint)throw new Error("service IA non configuré.");
 const headers={"Content-Type":"application/json"},token=window.Maths2Account?.accessToken;if(token)headers.Authorization="Bearer "+token;
 const failure=problem=>new Error(problem.title.toLowerCase()+". "+problem.message);
 let response;
 try{response=await fetch(endpoint,{method:"POST",headers,body:JSON.stringify({mode:"proof_review",exercise:context,context,messages:[{role:"user",text}],text:text+TUTOR.languageRule(aiLanguage()),image})});}
 catch(error){throw failure(TOOLS.classifyProblem({kind:"network"}));}
 const data=await response.json().catch(()=>null);
 if(!response.ok||!data?.reply)throw failure(TOOLS.classifyProblem({status:response.ok?502:response.status,code:data?.code,error:data?.error||"réponse illisible"}));
 return String(data.reply);
}
const proofExercise=id=>{const e=EXERCISES.find(item=>item.id===id);return e?{...e,level:exerciseLevelOf(e)}:null;};
const proofFlow=window.MathEvoProofFlow({
 $,esc,typeset,toast,save:()=>save(),persistSoon:()=>persistSoon(),getState:()=>state,isDemo:DEMO_TUTOR,request:requestProof,
 assistFor:id=>assistFor(id),
 onReport:id=>{go("exercises");openExercise(id);requestAnimationFrame(()=>$("#proofReport")?.scrollIntoView({behavior:window.MathEvoPrefs.scrollBehavior(),block:"start"}));}
});
function openTutorWithContext(message,context=null){tutorHintLevel=0;$("#tutorHintState").textContent="";
 activeTutorContext=context;
 activeMode="tutor";
 go("tutor");
 $$("#tutorModes .mode").forEach(b=>b.classList.toggle("active",b.dataset.mode==="tutor"));
 $("#chatInput").value=message;
 renderTutorContext();
 $("#chatInput").focus();
 $("#tutorStatus").textContent="Contexte préparé : tu peux préciser ta question avant l'envoi.";
}
// Le niveau et les notions fragiles ne sont transmis que si le profil adaptatif est activé.
/* Ce que l'appel vocal (voix.js) a le droit d'utiliser du tuteur. */
window.MathEvoTutorBridge={
 richText,typeset,toast,
 language:()=>aiLanguage(),
 context:()=>activeTutorContext,
 // La colle à préparer puis à passer à l'oral (aucune une fois corrigée).
 colle:()=>state.activeColle?.subject&&!state.activeColle.correction?state.activeColle:null,
 savePrep(prep){if(state.activeColle){state.activeColle.prep=prep;save();}},
 startOral(){const c=state.activeColle;activeTutorContext={type:"colle_orale",title:"Colle · "+(c.theme||"Mixte"),level:c.level,theme:c.theme,subject:String(c.subject).slice(0,6000)};return activeTutorContext;},
 endOral(){if(activeTutorContext?.type==="colle_orale"){activeTutorContext=null;renderTutorContext();}},
 // Même règle que pour un message écrit : sans compte ou sans Premium, l'envoi explique quoi faire.
 allowed(){if(DEMO_TUTOR||(window.Maths2Account?.accessToken&&premiumNow()))return true;if(!$("#chatInput").value.trim())$("#chatInput").value="Je voudrais parler avec le tuteur.";sendChat();return false;},
 // Les feuilles manuscrites, pour les montrer pendant l'appel ; « appel » est la feuille propre à l'appel.
 sheets(){
  const name=key=>key.startsWith("colle:")?"Brouillon de colle":key.startsWith("exam:")?"Copie d’examen":key.startsWith("exercise:")?"Exercice : "+(proofExercise(key.slice(9))?.title||"en cours"):"Feuille de l’appel";
  const written=Object.entries(state.notes||{}).filter(([key,n])=>key!=="appel"&&(n?.pages||[]).some(Boolean)).sort((a,b)=>(b[1].updatedAt||0)-(a[1].updatedAt||0));
  const list=[["appel",name("appel")],...written.map(([key])=>[key,name(key)])];
  // À l'oral d'une colle, c'est son brouillon qu'on montre.
  if(activeTutorContext?.type==="colle_orale"){const key="colle:"+state.activeColle?.id;if(!list.some(([k])=>k===key))list.push([key,name(key)]);return{first:key,list};}
  // La feuille remplie dans les deux dernières heures est proposée d'office.
  return{first:written[0]&&Date.now()-(written[0][1].updatedAt||0)<72e5?written[0][0]:"appel",list};
 },
 openSheet:(hostId,key)=>renderNotebook(hostId,key),
 sheetImage:async key=>state.notes?.[key]?composeNotebookPages(state.notes[key]):null,
 // La même feuille déjà affichée ailleurs est redessinée, pour ne pas écraser ce qui vient d'être écrit.
 refreshSheet(key,except){$$("[data-note-key]").forEach(host=>{if(host.id&&host.id!==except&&host.dataset.noteKey===key)renderNotebook(host.id,key);});},
 async ask(text,style,image){
  if($("#sendChat").disabled)return{error:"Le tuteur répond encore : attends sa réponse."};
  const showMode=()=>$$("#tutorModes .mode").forEach(b=>b.classList.toggle("active",b.dataset.mode===activeMode));
  const before=activeMode;
  activeMode=style==="colle"?"exam":activeMode==="concept"?"concept":"tutor";showMode();
  tutorOral=style;tutorOralPage=!!image;if(image)chatImage=image;$("#chatInput").value=text;
  try{if(!await sendChat()){if(image)chatImage=null;return{error:$("#tutorStatus").textContent};}}
  finally{tutorOral=null;tutorOralPage=false;if(activeMode==="exam"&&style==="colle"){activeMode=before;showMode();}}
  const last=chatHistory[chatHistory.length-1];
  return last?.role==="assistant"?{text:last.text}:{error:"Le tuteur n’a pas répondu."};
 }
};
// Langue des textes générés : celle de l'interface, sauf choix explicite dans le tuteur.
const aiLanguage=()=>{const chosen=state.prefs?.aiLanguage;return chosen&&chosen!=="auto"?chosen:window.MathEvoPrefs.get().language;};
function tutorRules(context,question){
 const profile=adaptiveOn()?state.adaptive:null;
 const weak=profile?ADAPT.overview(profile,TOPICS).filter(x=>x.mastery.level==="emerging").map(x=>x.topic.title):[];
 const found=TUTOR.findTopic(TOPICS,context,question);
 const level=profile&&found?ADAPT.estimate(profile,found.id).level:null;
 return TUTOR.instructions({level:context?.level||profile?.level||"",weak,topic:found,hintLevel:tutorHintLevel,wantsSolution:tutorWantsSolution,explain:activeMode==="concept",mastery:level,language:aiLanguage()});
}
const isolatedRequest=context=>["proof_review_exercise","intelligent_exam","intelligent_exam_correction","exam_photo_correction","colle","colle_correction"].includes(context?.type);
async function sendChat(){
 const abandon=()=>{if(isolatedRequest(activeTutorContext))pendingIsolated={context:activeTutorContext,text:$("#chatInput").value.trim()};return false;};
 if($("#sendChat").disabled){toast("Le tuteur répond encore : attends sa réponse.");return abandon()}
 const text=$("#chatInput").value.trim();if(!text&&!chatImage){toast("Écris une question ou joins une photo.");return abandon()}
 if(text.length>TOOLS.LIMITS.input){toast("Message trop long : raccourcis-le.");return abandon()}
 const endpoint=window.MATHS4_AI_ENDPOINT;if(!DEMO_TUTOR&&!endpoint){$("#tutorStatus").textContent="Échec du tuteur : service non configuré.";return false}
 if(pendingIsolated&&activeTutorContext===pendingIsolated.context&&text!==pendingIsolated.text){activeTutorContext=null;activeMode="tutor";$$(".mode").forEach(b=>b.classList.toggle("active",b.dataset.mode==="tutor"));}
 pendingIsolated=null;
 $("#chat .chat-problem")?.remove();
 // Sans connexion, le service refuserait : on le dit avant l'envoi, et le message reste dans la zone de saisie.
 if(!DEMO_TUTOR&&!window.Maths2Account?.accessToken){showTutorProblem(TOOLS.classifyProblem({kind:"auth"}),false);$("#tutorStatus").textContent="Échec du tuteur : connexion nécessaire.";return abandon()}
 // Toutes les fonctions IA sont réservées à Premium ; le serveur le vérifie aussi.
 if(!DEMO_TUTOR&&!premiumNow()){showTutorProblem(TOOLS.classifyProblem({kind:"premium"}),false);$("#tutorStatus").textContent="Le tuteur est réservé à Premium.";window.Maths2Account?.openOffers?.();return abandon()}
 const outgoing=text||"Voici ma démarche manuscrite. Peux-tu l'analyser ?";
 const contextAtSend=activeTutorContext,solutionAtSend=tutorWantsSolution,isolated=isolatedRequest(contextAtSend),uploadLabel=$("#uploadName").textContent;
 // Un sujet généré ou une correction ne sert qu'une fois : la question suivante repart d'un tuteur normal.
 const finishIsolated=()=>{if(isolated&&activeTutorContext===contextAtSend){activeTutorContext=null;activeMode="tutor";$$(".mode").forEach(b=>b.classList.toggle("active",b.dataset.mode==="tutor"));}};
 const sent=addChat("user",outgoing,{isolated});$("#chatInput").value="";const image=chatImage;chatImage=null;$("#tutorImage").value="";$("#uploadName").textContent="Aucune image jointe";$("#sendChat").disabled=true;$("#chatComposer")?.classList.add("is-sending");$("#tutorStatus").textContent="Le tuteur prépare sa réponse…";showTutorTyping();
 const modes={tutor:"Accompagne l'étudiant pas à pas. Ne donne pas immédiatement la solution. Pose une seule question utile à la fois et propose des indices progressifs.",concept:"Explique la notion de manière rigoureuse et progressive, avec définition, intuition, exemple et pièges classiques.",exam:"Agis comme un examinateur exigeant. Pose une question à la fois, n'aide pas spontanément et évalue précisément la réponse.",proof_review:"Analyse la démonstration manuscrite : repère la première étape fausse ou non justifiée, distingue le correct de l'incorrect et propose une question pour débloquer."};
 try{
  if(DEMO_TUTOR){
   await new Promise(resolve=>setTimeout(resolve,450));
   const demoContext=activeTutorContext;
   const demoReply=activeMode==="proof_review"
    ? (image
      ? "**Aperçu MathEvo Proof — simulation locale**\n\n**1. Lecture de la copie**\nDans la version réelle, l’image serait transcrite en étapes mathématiques. Ici, aucune analyse de l’image n’est effectuée.\n\n**2. Diagnostic pédagogique**\nExemple : une implication semble utilisée sans vérifier toutes les hypothèses du théorème invoqué.\n\n**3. Indice progressif**\nReprends la ligne concernée et écris explicitement les hypothèses qui permettent de passer à l’étape suivante.\n\n*Exemple simulé : aucune copie n’a été lue ni évaluée. Aucun appel IA, aucun crédit consommé.*"
      : "**Aperçu MathEvo Proof — simulation locale**\n\nColle une démonstration ou joins une photo pour parcourir l’interface. La vraie version analysera chaque ligne, vérifiera les hypothèses et quantificateurs, repérera la première erreur logique, puis proposera des indices progressifs.\n\n*Exemple simulé : aucun raisonnement IA n’a été exécuté.*")
    : demoContext?.type==="intelligent_exam"
      ? "**Aperçu des examens — simulation locale**\n\nUn sujet exemple va apparaître dans l’onglet Examens. Il est fixe et sert uniquement à tester l’affichage : il n’a pas été généré ni vérifié par une IA.\n\n*Aucun appel IA, aucun crédit consommé.*"
    : demoContext?.type==="colle"
      ? "**Aperçu des colles — simulation locale**\n\nUne colle exemple va apparaître dans l’onglet Colles. Elle sert à tester le parcours et la mise en page ; elle ne constitue pas un sujet de concours relu ni validé.\n\n*Aucun appel IA, aucun crédit consommé.*"
    : ["intelligent_exam_correction","exam_photo_correction","colle_correction"].includes(demoContext?.type)
      ? "**Aperçu de correction — simulation locale**\n\nLa vraie version analysera ta copie, attribuera les points, localisera la première erreur et proposera les corrections et priorités. Ici, ta copie et ta photo ne sont pas lues ni notées.\n\n*Aucune analyse réelle, aucun appel IA, aucun crédit consommé.*"
    : activeMode==="concept"
      ? "**Aperçu du tuteur — simulation locale**\n\nUne explication réelle suivra ce plan : définition précise, intuition, exemple détaillé, démonstration si nécessaire, puis pièges classiques.\n\n*Réponse simulée : aucun appel IA.*"
      : activeMode==="exam"
       ? "**Aperçu du mode examen — simulation locale**\n\nL’examinateur réel présentera une question, attendra ta réponse, puis évaluera la rigueur, la méthode et les calculs avec un barème.\n\n*Réponse simulée : aucun appel IA.*"
       : "**Aperçu du tuteur guidé — simulation locale**\n\nJe vais t’aider à débloquer ton raisonnement sans donner immédiatement la solution. Première étape : précise ce que tu as déjà essayé et indique la ligne qui te bloque.\n\n*Réponse simulée : aucun appel IA.*";
   $("#chatTyping")?.remove();
   addChat("assistant",demoReply,{isolated});
   finishIsolated();
   $("#tutorStatus").textContent="Mode aperçu gratuit : aucun appel IA, aucun crédit consommé.";
   if(demoContext?.type==="intelligent_exam"){
    state.activeExam={id:"demo-exam-"+Date.now(),source:"demo",title:"Exemple simulé · "+(demoContext.level||"L1")+" · "+(demoContext.category||"Mixte"),level:demoContext.level||"L1",category:demoContext.category||"Mixte",createdAt:Date.now(),subjectText:"# EXEMPLE SIMULÉ — SUJET DE MATHÉMATIQUES\n\n**Consigne :** ce sujet fixe sert uniquement à tester l’interface MathEvo. Il n’a pas été généré ni relu par une IA.\n\n## Exercice 1 — Analyse (8 points)\nSoit la suite définie par \\(u_n=\\frac{n}{n+1}\\).\n1. Montrer que \\(0\\leq u_n<1\\).\n2. Étudier le sens de variation de \\((u_n)\\).\n3. Déterminer sa limite. Justifier chaque étape.\n\n## Exercice 2 — Algèbre (6 points)\nSoit \\(A=\\begin{pmatrix}1&2\\\\0&3\\end{pmatrix}\\). Calculer son déterminant et déterminer ses valeurs propres.\n\n## Exercice 3 — Raisonnement (6 points)\nÉnoncer précisément le théorème des valeurs intermédiaires, puis expliquer pourquoi chacune de ses hypothèses est nécessaire dans un exemple simple.\n\n**Barème indicatif :** 20 points.\n\n*Exemple de démonstration uniquement : ne pas utiliser ce sujet comme annale officielle.*"};
    state.examDraft="";save();go("exams");renderExamView();
   }
   if(demoContext?.type==="colle"){
    state.activeColle={id:"demo-colle-"+Date.now(),source:"demo",level:demoContext.level||"Sup",theme:demoContext.theme||"Mixte",duration:demoContext.duration||20,createdAt:Date.now(),subject:"**EXEMPLE SIMULÉ — COLLE DE MATHÉMATIQUES**\n\nCe sujet fixe sert uniquement à tester le parcours MathEvo. Il n’a pas été généré ni validé par un professeur.\n\n**1. Question de cours (5 min)**\nÉnoncer et démontrer le théorème de convergence des suites croissantes et majorées. Préciser le rôle de la propriété de la borne supérieure de \\(\\mathbb R\\).\n\n**2. Exercice (10–15 min)**\nSoit \\(u_0\\in[0,1]\\) et \\(u_{n+1}=\\frac{1+u_n}{2}\\).\n(a) Montrer que l’intervalle \\[0,1\\] est stable.\n(b) Étudier le sens de variation de la suite.\n(c) Justifier sa convergence puis déterminer sa limite.\n\n**3. Relance**\nQue devient le raisonnement si l’on remplace \\(u_0\\in[0,1]\\) par une condition initiale quelconque ? Préciser les étapes à reprendre.\n\n*Sujet d’exemple : à vérifier et adapter au programme de la classe.*"};
    save();go("colles");renderColleView();
   }
   return true;
  }
  const requestHeaders={"Content-Type":"application/json"};const authToken=window.Maths2Account?.accessToken;if(authToken)requestHeaders.Authorization="Bearer "+authToken;
  const exerciseContext=["exercise","proof_review_exercise"].includes(contextAtSend?.type)?contextAtSend:null;
  const reviewInstructions=contextAtSend?.type==="intelligent_exam"?"\n\nLe sujet doit être original, cohérent, autonome, sans ambiguïté et de longueur compatible avec 2 pages maximum. Ne donne pas le corrigé.":contextAtSend?.type==="colle"?"\n\nLe sujet doit être conforme à une colle de CPGE Sup/Spé : hypothèses explicites, questions progressives, une question de cours à démontrer, un exercice principal et une relance, sans corrigé.":contextAtSend?.type==="colle_correction"?"\n\nÉvalue la maîtrise des définitions, la rigueur, la qualité des justifications et la progression orale. Signale la première erreur et les trois axes de progrès.":"";
  const requestText=(contextAtSend?.type==="subject"&&contextAtSend.action?"Réponds exactement à la demande de l’étudiant sur le sujet joint. Les pages du sujet sont en image : elles font foi si le texte extrait est abîmé.":modes[activeMode])+(contextAtSend?"\n\nContexte pédagogique : "+JSON.stringify(contextAtSend)+". Adapte ton explication à ce cours ou à cet exercice, ainsi qu’au niveau indiqué.":"")+reviewInstructions+"\n\nConsignes de rigueur : annoncer les hypothèses avant chaque théorème ; vérifier toutes les hypothèses ; distinguer implication et équivalence ; justifier chaque calcul ; ne jamais inventer un résultat. Adapter le vocabulaire au niveau 3ème, Seconde, Première, Terminale, L1, Sup ou Spé indiqué par l’étudiant. En cas d’incertitude, le signaler."+(["tutor","concept"].includes(activeMode)&&!isolatedRequest(contextAtSend)&&contextAtSend?.action!=="twin"?tutorRules(contextAtSend,outgoing):"")+(["tutor","concept"].includes(activeMode)&&!isolated?"":TUTOR.languageRule(aiLanguage()))+(tutorOral?ORAL_RULES[tutorOral]+(tutorOralPage?ORAL_PAGE_RULE:""):"")+(contextAtSend?.type==="colle_orale"?ORAL_SUBJECT_RULE:"")+"\n\nDemande de l’étudiant : "+outgoing;
  const failed=problem=>Object.assign(new Error(problem.title),{problem});
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),90000);
  let res,raw;
  try{
   res=await fetch(endpoint,{method:"POST",headers:requestHeaders,signal:controller.signal,body:JSON.stringify({mode:activeMode,exercise:exerciseContext,context:contextAtSend,messages:isolated?[{role:"user",text:outgoing}]:TOOLS.buildHistory(chatHistory),text:requestText,image})});
   raw=await res.text();
  }catch(err){throw failed(TOOLS.classifyProblem({kind:err.name==="AbortError"?"timeout":"network"}));}
  finally{clearTimeout(timer);}
  let data=null;try{data=JSON.parse(raw)}catch{}
  if(!res.ok||!data?.reply)throw failed(TOOLS.classifyProblem({status:res.ok?502:res.status,code:data?.code,error:data?.error||(data?"réponse vide":"réponse illisible")}));
  const reply=String(data.reply);$("#chatTyping")?.remove();
  const parsed=isolated?{text:reply,verdict:null,checks:[]}:TOOLS.parseReply(reply);
  const answer=addChat("assistant",parsed.text||reply,{isolated});
  if(!isolated)appendTutorEvidence(answer.node,parsed,contextAtSend,outgoing,solutionAtSend);
  finishIsolated();
  $("#tutorStatus").textContent=Number.isFinite(data.usage?.remaining)?"Réponse reçue · "+nb(data.usage.remaining,"message restant","messages restants")+" aujourd’hui.":"Réponse reçue.";

  if(contextAtSend?.type==="intelligent_exam"){
   state.activeExam={id:"exam-"+Date.now(),source:"ai",title:"Sujet généré · "+contextAtSend.level+" · "+contextAtSend.category,subjectText:reply,level:contextAtSend.level,category:contextAtSend.category,createdAt:Date.now()};
   state.examDraft="";save();go("exams");renderExamView();
  }
  if(["intelligent_exam_correction","exam_photo_correction"].includes(contextAtSend?.type)){
   state.activeExam=state.activeExam||{};state.activeExam.correction=reply;state.activeExam.correctionAt=Date.now();save();go("exams");renderExamView();
  }
  if(contextAtSend?.type==="colle"){
   state.activeColle={id:"colle-"+Date.now(),level:contextAtSend.level,theme:contextAtSend.theme,duration:contextAtSend.duration,subject:reply,createdAt:Date.now()};
   save();go("colles");renderColleView();
  }
  if(contextAtSend?.type==="colle_correction"){
   state.activeColle=state.activeColle||{};state.activeColle.correction=reply;save();go("colles");renderColleView();
  }
 }catch(err){
  $("#chatTyping")?.remove();
  const problem=err.problem||TOOLS.classifyProblem({kind:"server",error:String(err?.message||err)});
  // Rien n'est perdu : le message revient dans la zone de saisie, et l'erreur n'entre pas dans l'historique envoyé à l'IA.
  const at=chatHistory.indexOf(sent.entry);if(at>=0)chatHistory.splice(at,1);sent.node.remove();
  $("#chatInput").value=text;chatImage=image;if(image)$("#uploadName").textContent=uploadLabel;
  if(isolated)pendingIsolated={context:contextAtSend,text};
  showTutorProblem(problem,true);
  $("#tutorStatus").textContent="Échec du tuteur : "+problem.title.toLowerCase()+".";
  return false;
 }
 finally{$("#sendChat").disabled=false;$("#chatComposer")?.classList.remove("is-sending");renderTutorContext();}
 return true;
}
function resizeImage(file){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const scale=Math.min(1,1500/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=img.width*scale;c.height=img.height*scale;c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);resolve(c.toDataURL("image/jpeg",.8))};img.onerror=reject;img.src=url})}
function canUsePremiumAI(feature){
 if(DEMO_TUTOR)return true;
 if(window.Maths2Account?.isPremium!==true){window.Maths2Account?.openOffers?window.Maths2Account.openOffers():$("#accountOpen")?.click();toast("Réservé à Premium : "+feature+".");return false;}
 if(!window.Maths2Account?.accessToken){$("#accountOpen")?.click();toast("Connecte-toi à ton compte MathEvo pour utiliser l’IA.");return false;}
 return true;
}
function persistStudyState(){persist();}
function renderNotebook(hostId,key){
 const host=$("#"+hostId);if(!host)return;
 state.notes=state.notes||{};
 const record=state.notes[key]||(state.notes[key]={text:"",pages:[null]});
 if(!Array.isArray(record.pages)||!record.pages.length)record.pages=[null];
 let page=0,drawing=false,last=null,drawingPerformed=false,activeTool="pen",activeColor="#17243a",highlighterColor="#f4d94e";
 let history=[],historyIndex=-1,restoreToken=0,rulerStart=null,rulerBase=null,penPointer=null;
 const reviewLabel=key.startsWith("exercise:")?"Valider et envoyer à MathEvo Proof":"Valider et envoyer à l’IA";
 host.dataset.noteKey=key;
 host.innerHTML=
  '<div class="notebook-toolbar">'+
   '<button type="button" class="btn ghost" data-note-prev aria-label="Page précédente" title="Page précédente">←</button>'+
   '<span data-note-page>Page 1 / 1</span>'+
   '<button type="button" class="btn ghost" data-note-next aria-label="Page suivante" title="Page suivante">→</button>'+
   '<button type="button" class="btn ghost" data-note-add>+ Page</button>'+
   '<button type="button" class="btn ghost" data-note-clear>Effacer la page</button>'+
  '</div>'+
  '<textarea class="notebook-text" rows="3" placeholder="Notes textuelles, idées, calculs…"></textarea>'+
  '<p class="notebook-help">Écris sur la feuille avec un stylet (ou la souris) : tes doigts n’écrivent pas. Sans stylet, utilise les notes au clavier ou envoie une photo.</p>'+
  '<div class="notebook-drawing-tools" role="toolbar" aria-label="Outils d’écriture">'+
   '<div class="notebook-tool-group" aria-label="Outils">'+
    '<button type="button" class="notebook-tool active" data-note-tool="pen" aria-pressed="true" title="Stylo"><span class="tool-glyph">✎</span><span>Stylo</span></button>'+
    '<button type="button" class="notebook-tool" data-note-tool="highlighter" aria-pressed="false" title="Surligneur"><span class="tool-glyph highlighter-glyph">▰</span><span>Surligneur</span></button>'+
    '<button type="button" class="notebook-tool" data-note-tool="eraser" aria-pressed="false" title="Gomme"><span class="tool-glyph">▱</span><span>Gomme</span></button>'+
    '<button type="button" class="notebook-tool" data-note-tool="ruler" aria-pressed="false" title="Règle : tracer une ligne droite"><span class="tool-glyph">／</span><span>Règle</span></button>'+
   '</div>'+
   '<label class="notebook-color-control"><span>Couleur</span><input type="color" data-note-color value="#17243a" aria-label="Choisir la couleur du stylo"></label>'+
   '<div class="notebook-history-tools" aria-label="Historique">'+
    '<button type="button" class="notebook-tool history-tool" data-note-undo disabled title="Revenir en arrière" aria-label="Revenir en arrière">↶</button>'+
    '<button type="button" class="notebook-tool history-tool" data-note-redo disabled title="Rétablir" aria-label="Rétablir">↷</button>'+
   '</div>'+
  '</div>'+
  '<canvas class="notebook-canvas" width="900" height="1200" aria-label="Page de notes manuscrites"></canvas>'+
  '<div class="notebook-send-row"><button type="button" class="btn primary" data-note-review>'+reviewLabel+'</button><small>La feuille et les notes textuelles seront jointes à l’analyse IA · Premium</small></div>';
 const text=host.querySelector(".notebook-text"),canvas=host.querySelector("canvas"),ctx=canvas.getContext("2d"),status=host.querySelector("[data-note-page]");
 const undoButton=host.querySelector("[data-note-undo]"),redoButton=host.querySelector("[data-note-redo]"),colorInput=host.querySelector("[data-note-color]");
 text.value=record.text||"";
 text.addEventListener("input",()=>{record.text=text.value;persistSoon();});
 const blankPage=()=>{
  ctx.globalCompositeOperation="source-over";ctx.globalAlpha=1;
  ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle="#e7edf5";ctx.lineWidth=1;
  for(let y=72;y<canvas.height;y+=48){ctx.beginPath();ctx.moveTo(30,y);ctx.lineTo(canvas.width-30,y);ctx.stroke();}
 };
 const savePage=()=>{
  if(drawingPerformed)record.pages[page]=canvas.toDataURL("image/jpeg",.84);
  else record.pages[page]=null;
  persistStudyState();
 };
 const updateHistoryButtons=()=>{
  undoButton.disabled=historyIndex<=0;
  redoButton.disabled=historyIndex<0||historyIndex>=history.length-1;
 };
 const rememberState=()=>{
  history=history.slice(0,historyIndex+1);
  history.push({image:canvas.toDataURL("image/png"),hasContent:drawingPerformed});
  if(history.length>20)history.shift();
  historyIndex=history.length-1;
  updateHistoryButtons();
 };
 const applyHistory=nextIndex=>{
  if(nextIndex<0||nextIndex>=history.length)return;
  historyIndex=nextIndex;
  const snapshot=history[historyIndex],token=++restoreToken,img=new Image();
  img.onload=()=>{
   if(token!==restoreToken)return;
   ctx.clearRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(img,0,0,canvas.width,canvas.height);
   drawingPerformed=snapshot.hasContent;
   savePage();updateHistoryButtons();
  };
  img.src=snapshot.image;
 };
 const setTool=tool=>{
  activeTool=tool;
  host.querySelectorAll("[data-note-tool]").forEach(button=>{
   const selected=button.dataset.noteTool===tool;
   button.classList.toggle("active",selected);button.setAttribute("aria-pressed",selected?"true":"false");
  });
  canvas.dataset.tool=tool;
  canvas.style.cursor=tool==="ruler"?"crosshair":tool==="eraser"?"cell":"crosshair";
  colorInput.value=tool==="highlighter"?highlighterColor:activeColor;
 };
 const point=event=>{
  const rect=canvas.getBoundingClientRect();
  return {x:(event.clientX-rect.left)*canvas.width/rect.width,y:(event.clientY-rect.top)*canvas.height/rect.height};
 };
 const drawSegment=(from,to)=>{
  ctx.save();ctx.globalCompositeOperation="source-over";ctx.lineCap="round";ctx.lineJoin="round";
  ctx.beginPath();ctx.moveTo(from.x,from.y);ctx.lineTo(to.x,to.y);
  if(activeTool==="eraser"){ctx.globalAlpha=1;ctx.strokeStyle="#ffffff";ctx.lineWidth=29;}
  else if(activeTool==="highlighter"){ctx.globalAlpha=.34;ctx.strokeStyle=highlighterColor;ctx.lineWidth=25;}
  else{ctx.globalAlpha=1;ctx.strokeStyle=activeColor;ctx.lineWidth=3.2;}
  ctx.stroke();ctx.restore();
 };
 const restore=()=>{
  const token=++restoreToken,data=record.pages[page];
  blankPage();drawingPerformed=typeof data==="string"&&data.startsWith("data:image/");
  const finishRestore=()=>{
   if(token!==restoreToken)return;
   history=[];historyIndex=-1;rememberState();updateHistoryButtons();
  };
  if(drawingPerformed){
   const img=new Image();
   img.onload=()=>{if(token!==restoreToken)return;ctx.drawImage(img,0,0,canvas.width,canvas.height);finishRestore();};
   img.onerror=()=>{drawingPerformed=false;finishRestore();};
   img.src=data;
  }else finishRestore();
  status.textContent="Page "+(page+1)+" / "+record.pages.length;
  host.querySelector("[data-note-prev]").disabled=page===0;
  host.querySelector("[data-note-next]").disabled=page>=record.pages.length-1;
  host.querySelector("[data-note-add]").disabled=record.pages.length>=5;
 };
 host.querySelectorAll("[data-note-tool]").forEach(button=>button.addEventListener("click",()=>setTool(button.dataset.noteTool)));
 colorInput.addEventListener("input",()=>{if(activeTool==="highlighter")highlighterColor=colorInput.value;else activeColor=colorInput.value;});
 undoButton.onclick=()=>applyHistory(historyIndex-1);
 redoButton.onclick=()=>applyHistory(historyIndex+1);
 canvas.addEventListener("pointerdown",event=>{
  // Stylet ou souris uniquement : un doigt ou la paume posés sur la feuille ne tracent rien.
  if(event.pointerType==="touch"){event.preventDefault();return;}
  if(drawing||(event.pointerType==="mouse"&&event.button!==0))return;
  event.preventDefault();drawing=true;drawingPerformed=true;last=point(event);penPointer=event.pointerId;
  canvas.setPointerCapture(event.pointerId);
  if(activeTool==="ruler"){rulerStart=last;rulerBase=ctx.getImageData(0,0,canvas.width,canvas.height);return;}
  if(activeTool==="pen"||activeTool==="highlighter"){
   drawSegment(last,{x:last.x+.1,y:last.y+.1});
  }else if(activeTool==="eraser"){
   drawSegment(last,{x:last.x+.1,y:last.y+.1});
  }
 });
 canvas.addEventListener("pointermove",event=>{
  if(!drawing||event.pointerId!==penPointer)return;
  const p=point(event);
  if(activeTool==="ruler"&&rulerStart&&rulerBase){
   ctx.putImageData(rulerBase,0,0);
   ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";ctx.strokeStyle=activeColor;ctx.lineWidth=3.2;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(rulerStart.x,rulerStart.y);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.restore();
  }else if(last){drawSegment(last,p);}
  last=p;
 });
 const finish=event=>{
  if(!drawing||event.pointerId!==penPointer)return;
  drawing=false;penPointer=null;last=null;rulerStart=null;rulerBase=null;
  record.updatedAt=Date.now();
  rememberState();savePage();
 };
 ["pointerup","pointercancel","lostpointercapture"].forEach(name=>canvas.addEventListener(name,finish));
 host.querySelector("[data-note-prev]").onclick=()=>{if(page>0){savePage();page--;restore();}};
 host.querySelector("[data-note-next]").onclick=()=>{if(page<record.pages.length-1){savePage();page++;restore();}};
 host.querySelector("[data-note-add]").onclick=()=>{if(record.pages.length>=5)return;savePage();record.pages.push(null);page=record.pages.length-1;restore();persistStudyState();};
 host.querySelector("[data-note-review]").onclick=()=>sendNotebookToAI(key,record,savePage);
 host.querySelector("[data-note-clear]").onclick=()=>{if(confirm("Effacer le contenu de cette page ?")){record.pages[page]=null;persistStudyState();restore();}};
 restore();setTool("pen");
}
async function composeNotebookPages(record){
 const pages=(record.pages||[]).filter(value=>typeof value==="string"&&value.startsWith("data:image/"));
 if(!pages.length)return null;
 const images=await Promise.all(pages.map(src=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error("Une page de notes n’a pas pu être lue."));img.src=src;})));
 const widths=images.map(img=>Math.min(1100,img.width));
 const heights=images.map((img,index)=>Math.round(img.height*widths[index]/img.width));
 const header=52,gap=36,totalHeight=heights.reduce((sum,value)=>sum+value+header,0)+gap*(images.length-1);
 const maxWidth=Math.max(...widths),scale=Math.min(1,1400/maxWidth,4400/totalHeight);
 const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(maxWidth*scale));canvas.height=Math.max(1,Math.round(totalHeight*scale));
 const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
 let y=0;
 images.forEach((img,index)=>{ctx.fillStyle="#25324a";ctx.font="bold "+Math.max(14,Math.round(24*scale))+"px Arial";ctx.fillText("NOTES — PAGE "+(index+1),18*scale,y+34*scale);y+=header*scale;const width=Math.round(widths[index]*scale),height=Math.round(heights[index]*scale);ctx.drawImage(img,0,y,width,height);y+=height+gap*scale;});
 return canvas.toDataURL("image/jpeg",.8);
}
async function sendNotebookToAI(key,record,saveCurrentPage){
 if(!canUsePremiumAI("L’analyse des notes manuscrites"))return;
 saveCurrentPage();
 const pages=(record.pages||[]).filter(value=>typeof value==="string"&&value.startsWith("data:image/"));
 const writtenText=String(record.text||"").trim();
 if(!pages.length&&!writtenText){toast("Écris quelque chose sur la feuille ou dans le champ de notes avant l’envoi.");return;}
 let image=null;
 try{image=await composeNotebookPages(record);}catch(error){toast(error.message||"Impossible de préparer les notes.");return;}
 const pageSummary=nb(pages.length,"page manuscrite","pages manuscrites");
 const noteText=writtenText?"\n\nNOTES TEXTUELLES :\n"+writtenText:"";
 if(key.startsWith("exercise:")){
  const e=proofExercise(key.slice("exercise:".length));
  if(!e){toast("Exercice introuvable.");return;}
  proofFlow.start(e,{text:writtenText,image});return;
 }else if(key.startsWith("exam:")){
  const exam=state.activeExam||{};
  activeTutorContext={type:"exam_photo_correction",level:exam.level||$("#examLevel")?.value||"L1",category:exam.category||"Mixte",subject:examSubjectText()||"Sujet non fourni."};
  activeMode="exam";$$(".mode").forEach(button=>button.classList.toggle("active",button.dataset.mode==="exam"));
  $("#chatInput").value="Corrige mes notes manuscrites par rapport au sujet de l’examen actif. Sujet : "+activeTutorContext.subject+".\n\n"+pageSummary+noteText+"\n\nÉvalue les réponses, donne un barème indicatif, signale la première erreur de raisonnement, explique les erreurs de calcul ou de rigueur et donne trois priorités de travail.";
  if(hasSubjectPages()){try{image=image?await combineExamCopyImages(pages):await subjectSheet();}catch(error){toast("Impossible de joindre le sujet à tes notes : "+error.message);return;}}
 }else if(key.startsWith("colle:")){
  const colle=state.activeColle||{};
  activeTutorContext={type:"colle_correction",level:colle.level||$("#colleLevel")?.value||"Sup",theme:colle.theme||$("#colleTheme")?.value||"Mixte",subject:colle.subject||"Sujet non fourni.",answer:"Voir les notes manuscrites jointes. "+pageSummary+noteText};
  activeMode="exam";$$(".mode").forEach(button=>button.classList.toggle("active",button.dataset.mode==="exam"));
  $("#chatInput").value="Analyse mon brouillon de colle et ma réponse manuscrite. Sujet : "+activeTutorContext.subject+".\n\n"+pageSummary+noteText+"\n\nÉvalue le contenu mathématique, la précision des définitions et théorèmes, la rigueur, la structure de l’exposé, la première erreur éventuelle et trois axes de progrès.";
 }else{toast("Ce carnet ne dispose pas encore d’un mode de correction.");return;}
 chatImage=image;go("tutor");sendChat();
}
function renderProofPriorities(){
 const host=$("#proofPriorities");if(!host)return;
 const items=Object.entries(state.proofPriorities||{}).filter(([,p])=>p?.active!==false).sort((a,b)=>(b[1].createdAt||0)-(a[1].createdAt||0));
 host.hidden=!items.length;
 if(!items.length){host.innerHTML="";return;}
 host.innerHTML='<div class="panel-head"><div><div class="eyebrow">MATHÉVO PROOF</div><h3>Les points à retravailler en priorité</h3></div><span class="tag">SUIVI PERSONNEL</span></div>'+items.map(([id,p])=>{const t=topic(id);return t?'<div class="proof-priority-row"><div><b>'+esc(t.title)+'</b><small>'+esc(t.category)+' · Bilan du '+new Date(p.createdAt).toLocaleDateString("fr-FR")+'</small><p>'+esc(String(p.summary||"").replace(/[#*]/g," ").slice(0,190))+'</p></div><button type="button" class="btn ghost" data-proof-topic="'+esc(id)+'">Reprendre →</button></div>':""}).join("");
 $$("#proofPriorities [data-proof-topic]").forEach(button=>button.onclick=()=>{const ex=EXERCISES.find(item=>item.topic===button.dataset.proofTopic);if(ex){go("exercises");openExercise(ex.id);}else go("courses");});
}
function startExerciseProofReview(id){
 const e=proofExercise(id);if(!e)return;
 const answer=$("#selfAnswer")?.value.trim()||state.drafts?.[id]||"";
 const photo=proofAttachment?.exerciseId===id?proofAttachment.image:null;
 if(!answer&&!photo){toast("Écris ta démarche ou ajoute une photo avant de continuer.");return;}
 if(!canUsePremiumAI("MathEvo Proof"))return;
 proofAttachment=null;
 proofFlow.start(e,{text:answer,image:photo});
}
const MAX_SUBJECT_PAGES=6,PAGE_WIDTH=800;
function whiteCanvas(width,height){
 const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(width));canvas.height=Math.max(1,Math.round(height));
 const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);return canvas;
}
const loadImage=data=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error("Une image n’a pas pu être lue."));img.src=data;});
const pageTile=(source,label,sy=0,height=source.height)=>({source,label,sy,width:source.width,height});
// Chaque page du PDF devient une image de même largeur.
async function renderPdfPages(file){
 if(!window.pdfjsLib)throw new Error("Le lecteur PDF n’est pas chargé. Réessaie dans quelques secondes.");
 window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
 const pdf=await window.pdfjsLib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;
 if(pdf.numPages>MAX_SUBJECT_PAGES)throw new Error("Le sujet doit contenir 6 pages maximum.");
 const pages=[];
 for(let n=1;n<=pdf.numPages;n++){
  const page=await pdf.getPage(n),base=page.getViewport({scale:1}),viewport=page.getViewport({scale:Math.min(PAGE_WIDTH/base.width,1600/base.height)}),canvas=whiteCanvas(viewport.width,viewport.height);
  await page.render({canvasContext:canvas.getContext("2d"),viewport}).promise;
  pages.push(canvas);
 }
 return pages;
}
// Planche envoyée à l'IA : les pages côte à côte, pour qu'elles restent lisibles même à six.
function pageSheet(tiles){
 const count=tiles.length,columns=count<=1?1:count===2||count===4?2:count<=6?3:4,label=36;
 const cellHeight=Math.round(PAGE_WIDTH*Math.min(1.42,Math.max(...tiles.map(t=>t.height/t.width))));
 const canvas=whiteCanvas(columns*PAGE_WIDTH,Math.ceil(count/columns)*(cellHeight+label)),ctx=canvas.getContext("2d");
 ctx.fillStyle="#25324a";ctx.strokeStyle="#9aa6bd";ctx.font="bold 24px Arial";
 tiles.forEach((tile,index)=>{
  const x=(index%columns)*PAGE_WIDTH,y=Math.floor(index/columns)*(cellHeight+label),scale=Math.min(PAGE_WIDTH/tile.width,cellHeight/tile.height);
  ctx.fillText(tile.label,x+16,y+26);
  ctx.drawImage(tile.source,0,tile.sy,tile.width,tile.height,x,y+label,tile.width*scale,tile.height*scale);
  ctx.strokeRect(x,y,PAGE_WIDTH,cellHeight+label);
 });
 return canvas.toDataURL("image/jpeg",.75);
}
/* Pages du sujet actif, prêtes à être envoyées. Les sujets importés avant le 22 déc. 2026 sont enregistrés en une seule
   image, redécoupée ici ; les autres ont leurs pages dans le stockage de l'atelier (sujets.js). */
async function subjectTiles(max=8){
 const exam=state.activeExam;if(!exam)return[];
 if(exam.subjectImage){
  const image=await loadImage(exam.subjectImage),heights=exam.pageHeights||[image.height];let y=0;
  return heights.map((height,index)=>{const tile=pageTile(image,"SUJET"+(heights.length>1?" · page "+(index+1):""),y,height);y+=height;return tile;});
 }
 if(!exam.parts)return[];
 const pages=(await window.MathEvoSujets.readPages(exam.id)).slice(0,max);
 return (await Promise.all(pages.map(loadImage))).map((image,index)=>pageTile(image,"SUJET · page "+(index+1)));
}
async function subjectSheet(){const tiles=await subjectTiles();return tiles.length?pageSheet(tiles):null;}
async function combineExamCopyImages(copy){
 const copies=[].concat(copy),tiles=await subjectTiles(6);
 if(!tiles.length)return copies[0];
 const answers=await Promise.all(copies.map(loadImage));
 return pageSheet([...tiles,...answers.map((img,index)=>pageTile(img,"COPIE DE L’ÉTUDIANT"+(answers.length>1?" · page "+(index+1):"")))]);
}
const hasSubjectPages=()=>!!(state.activeExam?.subjectImage||state.activeExam?.parts);
// Texte du sujet transmis à l'IA avec les pages : celui du sujet généré, ou celui lu dans le PDF.
const examSubjectText=()=>state.activeExam?.subjectText||(state.activeExam?.parts||[]).map(part=>part.texte).join("\n\n").slice(0,9000)||state.activeExam?.title||"";
function submitExamPhoto(){
 if(!canUsePremiumAI("La correction d’une copie photographiée"))return;
 if(!pendingExamCopyImage){toast("Ajoute une photo de ta copie avant l’envoi.");return;}
 activeMode="exam";activeTutorContext={type:"exam_photo_correction",level:state.activeExam?.level||$("#examLevel")?.value||"L1",category:state.activeExam?.category||$("#examCategory")?.value||"Mixte",subject:examSubjectText()||"Sujet non fourni."};
 $("#chatInput").value="Corrige cette copie photographiée par rapport au sujet joint ou décrit dans le contexte. Établis un barème sur 20, attribue les points question par question, distingue erreur de calcul, erreur de méthode et manque de rigueur. Identifie la première étape incorrecte, fournis la correction détaillée et trois priorités de travail.";
 Promise.resolve(hasSubjectPages()?combineExamCopyImages(pendingExamCopyImage):pendingExamCopyImage).then(combined=>{chatImage=combined;go("tutor");sendChat();}).catch(error=>toast("Impossible de préparer les images : "+error.message));
}
/* Accès de l'atelier de sujets (sujets.js) et des sujets corrigés (sujets-blancs.js). */
window.MathEvoExamBridge=Object.freeze({
 exam:()=>state.activeExam,
 level:()=>$("#examLevel")?.value||myLevel()||"Terminale",
 sansNiveau:()=>!myLevel(),
 setExam:exam=>{state.activeExam=exam;state.examDraft="";const answer=$("#examAnswer");if(answer)answer.value="";save();renderExamView();},
 allowed:feature=>canUsePremiumAI(feature),
 toast:message=>toast(message),
 resizeImage:file=>resizeImage(file),
 sheet:async pages=>pageSheet((await Promise.all(pages.map(page=>loadImage(page.src)))).map((image,index)=>pageTile(image,pages[index].label))),
 blancs:()=>trainingState().blancs||{},
 recordExam:(id,score,title)=>{const t=trainingState();t.blancs={...(t.blancs||{}),[id]:{score,at:Date.now()}};if(!Array.isArray(t.controles))t.controles=[];t.controles.push({t:Date.now(),n:score,nom:title||"Sujet complet",f:"sujet",ch:[]});while(t.controles.length>80)t.controles.shift();countToday();persist();},
 ask:async({text,image,context,mode,solution})=>{
  activeTutorContext=context;activeMode=mode;tutorHintLevel=context.action==="start"?1:0;tutorWantsSolution=!!solution;chatImage=image||null;
  $$("#tutorModes .mode").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));
  $("#chatInput").value=text;$("#uploadName").textContent=image?"Pages du sujet jointes":"Aucune image jointe";
  go("tutor");renderTutorContext();
  // Les questions suivantes portent toujours sur le sujet, avec les règles habituelles du tuteur.
  try{return await sendChat();}finally{tutorWantsSolution=false;if(activeTutorContext===context){activeTutorContext={...context,action:null};if(activeMode==="exam")activeMode="tutor";$$("#tutorModes .mode").forEach(b=>b.classList.toggle("active",b.dataset.mode===activeMode));}}
 }
});
function renderExamView(){
 configureExamPage();
 // La copie et les notes n'apparaissent qu'avec un sujet ouvert ou un brouillon commencé.
 const notes=state.notes?.["exam:"+(state.activeExam?.id||"draft")];$("#view-exams").dataset.copie=state.activeExam||(state.examDraft||"").trim()||(notes&&(String(notes.text||"").trim()||(notes.pages||[]).some(Boolean)))?"1":"0";
 window.MathEvoSujets?.render();window.MathEvoSujetsBlancs?.render();
 const plain=state.activeExam&&!state.activeExam.parts;
 const preview=$("#examSubjectPreview");if(preview){preview.hidden=!plain&&!state.activeExam?.correction;preview.innerHTML=state.activeExam?'<div class="exam-preview-head"><b>'+esc(state.activeExam.title||"Sujet actif")+'</b><small>'+esc(state.activeExam.source==="demo"?"Exemple simulé · aucun appel IA":state.activeExam.source==="ai"?"Sujet généré par IA":nb(state.activeExam.pageCount||1,"page importée","pages importées"))+'</small></div>'+(state.activeExam.subjectImage?'<div class="exam-subject-pages"><img alt="Sujet importé" src="'+state.activeExam.subjectImage+'"></div>':"")+(state.activeExam.subjectText?'<div class="exam-generated-content">'+richText(state.activeExam.subjectText)+'</div>':"")+(state.activeExam.correction?'<details class="exam-correction"><summary>Voir le bilan et la correction IA</summary><div>'+richText(state.activeExam.correction)+'</div></details>':''):"";if(state.activeExam?.subjectText||state.activeExam?.correction)typeset(preview);}
 const answer=$("#examAnswer");if(answer)answer.value=state.examDraft||"";
 if($("#examNotebook"))renderNotebook("examNotebook","exam:"+(state.activeExam?.id||"draft"));
 ADAPT_UI.renderResultForm(adaptiveContext(),"examResult","exam",state.activeExam);
}
function renderColleView(){
 fillThemeSelect($("#colleTheme"),$("#colleLevel")?.value);
 const host=$("#colleSubject");if(host){host.hidden=!state.activeColle;host.innerHTML=state.activeColle?'<div class="eyebrow">SUJET DE COLLE · '+esc(state.activeColle.level||"Sup")+(state.activeColle.source==="demo"?" · EXEMPLE SIMULÉ":"")+'</div><div>'+richText(state.activeColle.subject||"")+'</div>'+(state.activeColle.correction?'<details class="exam-correction"><summary>Voir l’analyse</summary><div>'+richText(state.activeColle.correction)+'</div></details>':''):'<p class="subtle">Génère un sujet pour afficher ta prochaine colle.</p>';typeset(host);}
 if($("#colleNotebook"))renderNotebook("colleNotebook","colle:"+(state.activeColle?.id||"draft"));
 if($("#colleAnswer"))$("#colleAnswer").value=state.colleDraft||"";
 ADAPT_UI.renderResultForm(adaptiveContext(),"colleResult","colle",state.activeColle);
}
function startColle(){
 chatImage=null;
 if(!canUsePremiumAI("Les colles générées par IA"))return;
 const level=$("#colleLevel").value,theme=$("#colleTheme").value,duration=Number($("#colleDuration").value);
 activeMode="exam";activeTutorContext={type:"colle",level,theme,duration};
 $$(".mode").forEach(button=>button.classList.toggle("active",button.dataset.mode==="exam"));
 $("#chatInput").value="Prépare un sujet de colle de mathématiques niveau "+level+(isCourseTheme(theme)?", portant uniquement sur le thème « "+theme+" »":", thème "+theme)+", durée "+duration+" minutes. Le sujet doit être irréprochable, avec des énoncés non ambigus, hypothèses explicites, questions progressives, une question de cours à démontrer, un exercice principal et une relance. Donne un barème indicatif, mais ne fournis pas le corrigé. Les questions doivent correspondre à un programme de CPGE et être faisables dans le temps annoncé.";
 go("tutor");sendChat();
}
function submitColle(){
 chatImage=null;
 if(!canUsePremiumAI("L’analyse IA des colles"))return;
 const answer=$("#colleAnswer")?.value.trim()||state.colleDraft||"";
 if(!answer){toast("Rédige ta réponse avant de demander une analyse.");return;}
 activeMode="exam";activeTutorContext={type:"colle_correction",level:state.activeColle?.level||$("#colleLevel").value,theme:state.activeColle?.theme||$("#colleTheme").value,subject:state.activeColle?.subject||"",answer};
 $("#chatInput").value="Évalue ma prestation orale selon les attentes d'une colle de CPGE. Voici le sujet :\n"+activeTutorContext.subject+"\n\nMa réponse :\n"+answer+"\n\nDonne un bilan précis sur le fond, la rigueur, la rédaction orale, la première erreur éventuelle, une correction rigoureuse et trois axes de progrès.";
 go("tutor");sendChat();
}

/* Le papier affiché derrière les pages (cahier.css). Les anciens fonds colorés reviennent aux grands carreaux. */
const PAPERS=["seyes","carreaux","points","uni"];
function applyMathevoTheme(value){
 const selected=PAPERS.includes(value)?value:"seyes";
 document.documentElement.dataset.paper=selected;
 localStorage.setItem("mathevo_background_v1",selected);
 $$(".theme-swatch").forEach(button=>button.classList.toggle("active",button.dataset.theme===selected));
}
/* Fenêtres (compte, papier, recherche, défi…) : Tab reste dans la fenêtre ouverte, puis revient au bouton d'où elle est partie. */
function gardeClavier(){
 const CIBLES='a[href],button,input,select,textarea,summary,[tabindex]:not([tabindex="-1"])',visible=e=>!e.disabled&&e.getClientRects().length>0;
 let dehors=null,dedans=false;
 document.addEventListener("focusin",event=>{dedans=!!event.target.closest?.('[role="dialog"]');if(!dedans)dehors=event.target;});
 document.addEventListener("keydown",event=>{
  if(event.key!=="Tab"||event.defaultPrevented)return;
  const actif=document.activeElement,box=$$('[role="dialog"][aria-modal="true"]').filter(visible).pop();
  if(!box){if(dedans&&actif===document.body&&dehors?.isConnected&&visible(dehors)){event.preventDefault();dedans=false;dehors.focus();}return;}
  const liste=[...box.querySelectorAll(CIBLES)].filter(visible),ici=liste.indexOf(actif);
  if(!liste.length||(ici<0&&box.contains(actif)))return;
  if(ici<0||ici===(event.shiftKey?0:liste.length-1)){event.preventDefault();liste[event.shiftKey?liste.length-1:0].focus();}
 });
}
function initThemePicker(){
 gardeClavier();
 const saved=localStorage.getItem("mathevo_background_v1")||"seyes";
 applyMathevoTheme(saved);
 const modal=$("#themeModal");
 if(!modal)return;
 $("#themeOpen").onclick=()=>{modal.hidden=false;};
 $("#themeClose").onclick=()=>{modal.hidden=true;};
 modal.addEventListener("click",event=>{if(event.target===modal)modal.hidden=true;});
 document.addEventListener("keydown",event=>{if(event.key==="Escape")modal.hidden=true;});
 $$(".theme-swatch").forEach(button=>button.onclick=()=>applyMathevoTheme(button.dataset.theme));
 const mode=$("#modeToggle"),dark=()=>document.documentElement.dataset.theme==="dark";
 const nameMode=()=>{if(mode)mode.setAttribute("aria-label",dark()?"Passer en mode clair":"Passer en mode nuit");};
 if(mode)mode.onclick=()=>{window.MathEvoPrefs.set({theme:dark()?"light":"dark"});nameMode();};
 nameMode();
}
function init(){
  if(window.__maths20InitDone)return;
  window.__maths20InitDone=true;
 sanitizeImportedState();ensureAdaptive();
 // Arrivée directe sur « Examens » ou « Colles » (lien, rechargement) : le niveau de l’élève est déjà choisi.
 presetExams();presetColles();
 initThemePicker();
 $$("[data-view]").forEach(b=>b.addEventListener("click",()=>b.closest(".sidebar")&&!b.closest(".brand-row")?openMenu(b.dataset.view):go(b.dataset.view)));
 $$(".nav-toggle").forEach(b=>b.addEventListener("click",()=>{const group=b.closest(".nav-group");const ouvre=!group.classList.contains("open");openNavGroup(ouvre?group:null);if(ouvre)setTimeout(()=>group.scrollIntoView({block:"nearest",behavior:window.MathEvoPrefs.scrollBehavior()}),300);}));
 $("#navLevel")?.addEventListener("change",event=>adaptiveContext().updateAdaptive({level:event.target.value}));
 document.addEventListener("click",()=>syncNav());
 $$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
 // Sur ordinateur, le menu se replie pour laisser plus de place au contenu ; le choix est mémorisé.
 const SIDE_KEY="mathevo_menu_replie",narrow=()=>window.matchMedia("(max-width:800px)").matches||document.documentElement.dataset.device==="phone"; // un téléphone couché dépasse 800 px, mais garde son menu en tiroir
 const setCollapsed=value=>{
  document.body.classList.toggle("sidebar-collapsed",value);
  const toggle=$("#sidebarToggle");
  if(toggle){toggle.setAttribute("aria-expanded",String(!value));toggle.setAttribute("aria-label",value?"Afficher le menu":"Masquer le menu");toggle.title=value?"Afficher le menu":"Masquer le menu";}
  $("#mobileMenu")?.setAttribute("aria-label",value?"Afficher le menu":"Ouvrir le menu");
  try{localStorage.setItem(SIDE_KEY,value?"1":"0");}catch{}
 };
 try{if(localStorage.getItem(SIDE_KEY)==="1")setCollapsed(true);}catch{}
 $("#sidebarToggle")?.addEventListener("click",()=>{if(narrow())closeMobileSidebar();else setCollapsed(true);});
 $("#mobileMenu").onclick=()=>{if(!narrow()){setCollapsed(!document.body.classList.contains("sidebar-collapsed"));return;}const opening=!$("#sidebar").classList.contains("open");if(opening){$("#sidebar").classList.add("open");$("#sidebarBackdrop").classList.add("visible");document.body.classList.add("sidebar-open");}else closeMobileSidebar();};
 $("#sidebarBackdrop").onclick=closeMobileSidebar;
 $("#examLevel")?.addEventListener("change",()=>configureExamPage());
 $("#colleLevel")?.addEventListener("change",event=>fillThemeSelect($("#colleTheme"),event.target.value));
 $("#reviewBackModes").onclick=()=>renderReviewStart();
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMobileSidebar();});
 $("#resetData").onclick=()=>{if(confirm("Effacer toute la progression locale de MathEvo ?")){STORE.backupBeforeReplace(localStorage);state=blank();ensureAdaptive();save();go("home");toast("Progression réinitialisée.")}};
 $("#exportData").onclick=()=>{
  const payload={app:"MathEvo",version:1,exportedAt:new Date().toISOString(),state};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="mathevo-sauvegarde-"+new Date().toISOString().slice(0,10)+".json";
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  toast("Sauvegarde téléchargée.");
 };
 $("#importData").onchange=async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{
   const payload=JSON.parse(await file.text()),incoming=payload.state||payload;
   if(!incoming||typeof incoming!=="object"||Array.isArray(incoming)||!Array.isArray(incoming.solved)||!incoming.attempts||typeof incoming.attempts!=="object"||!incoming.reviews||typeof incoming.reviews!=="object")throw new Error("Format de sauvegarde non reconnu.");
   if(!confirm("Importer cette sauvegarde et remplacer la progression actuellement enregistrée sur cet appareil ?"))return;
   if(!STORE.backupBeforeReplace(localStorage))throw new Error("copie de secours impossible : rien n'a été remplacé.");
   state=STORE.complete(blank(),incoming);
   sanitizeImportedState();ensureAdaptive();persist();renderDashboard();renderCourses();renderExercises();renderProgress();go("home");
   toast("Progression restaurée.");
  }catch(err){toast("Import impossible : "+err.message)}
  finally{e.target.value=""}
 };
 $("#courseSearch").addEventListener("input",()=>{activeTopic=null;renderCourses();});
 $("#exerciseBackThemes").onclick=()=>{exTopic="";activeExercise=null;renderExercises();syncNav();toPageTop();};
 let searching=null;
 $("#exerciseSearch").addEventListener("input",()=>{clearTimeout(searching);searching=setTimeout(renderExercises,160);});
 $("#tutorModes").onclick=e=>{const b=e.target.closest("[data-mode]");if(!b)return;activeMode=b.dataset.mode;$$(".mode").forEach(x=>x.classList.toggle("active",x===b));$("#tutorStatus").textContent="Mode sélectionné : "+b.textContent};
 $("#sendChat").onclick=sendChat;$("#chatInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendChat()}});
 const askTutorStep=async(message,solution)=>{
  if(!chatHistory.length&&!$("#chatInput").value.trim()){toast("Pose d’abord ta question.");return;}
  if($("#sendChat").disabled)return;
  activeMode="tutor";$$("#tutorModes .mode").forEach(b=>b.classList.toggle("active",b.dataset.mode==="tutor"));
  if(!$("#chatInput").value.trim())$("#chatInput").value=message;
  tutorWantsSolution=solution;
  try{return await sendChat();}finally{tutorWantsSolution=false;}
 };
 // Le palier n'avance que si l'indice est réellement arrivé.
 $("#tutorHint").onclick=async()=>{const previous=tutorHintLevel;tutorHintLevel=Math.min(TUTOR.MAX_HINT,tutorHintLevel+1);$("#tutorHintState").textContent="Palier d’indice "+tutorHintLevel+" sur "+TUTOR.MAX_HINT;if(!await askTutorStep("Donne-moi un indice un peu plus précis.",false)){tutorHintLevel=previous;$("#tutorHintState").textContent=previous?"Palier d’indice "+previous+" sur "+TUTOR.MAX_HINT:"";}};
 $("#tutorSolution").onclick=()=>{if(confirm("Voir la solution complète ? Essaie d’abord les indices pour apprendre davantage."))askTutorStep("Je voudrais maintenant la solution complète et justifiée.",true);};
 $("#clearChat").onclick=()=>{tutorHintLevel=0;$("#tutorHintState").textContent="";chatHistory=[];activeTutorContext=null;pendingIsolated=null;renderTutorContext();$("#chat").innerHTML='<div class="chat-welcome"><span>✳</span><h3>Nouvelle discussion</h3><p>Sur quoi souhaites-tu travailler ?</p></div>'};
 $("#tutorImage").onchange=async e=>{const f=e.target.files?.[0];if(!f)return;const isPdf=f.type==="application/pdf"||f.name.toLowerCase().endsWith(".pdf");if(f.size>(isPdf?25:8)*1024*1024){toast(isPdf?"Fichier limité à 25 Mo.":"Fichier limité à 8 Mo.");e.target.value="";return}try{if(isPdf){if(window.Maths2Account?.isPremium!==true&&!DEMO_TUTOR){$("#accountOpen")?.click();e.target.value="";toast("L’import et la correction de sujets PDF sont réservés à Premium.");return}const pages=await renderPdfPages(f);chatImage=pageSheet(pages.map((page,index)=>pageTile(page,"PAGE "+(index+1))));$("#uploadName").textContent=f.name+" · "+nb(pages.length,"page","pages")+" · prêt";$("#chatInput").value="Analyse ce sujet d’établissement et corrige directement chaque question avec une solution rigoureuse, en indiquant les erreurs classiques et les points de méthode.";activeMode="proof_review";$$(".mode").forEach(b=>b.classList.toggle("active",b.dataset.mode==="proof_review"))}else{chatImage=await resizeImage(f);$("#uploadName").textContent=f.name+" · prête"}}catch(err){chatImage=null;$("#uploadName").textContent="Aucun fichier joint";toast(err.message||"Lecture du fichier impossible.");e.target.value=""}};
 if(state.lastDay!==new Date().toDateString()){const yesterday=new Date(Date.now()-86400000).toDateString();state.streak=state.lastDay===yesterday?state.streak+1:1;state.lastDay=new Date().toDateString();save()}
 const language=$("#tutorLanguage");
 if(language){language.value=state.prefs?.aiLanguage||"auto";language.onchange=()=>{state.prefs={...state.prefs,aiLanguage:language.value};persist();};}
 $("#startIntelligentExam")?.addEventListener("click",startIntelligentExam);
 $("#submitIntelligentExam")?.addEventListener("click",submitIntelligentExam);
 $("#importExamUrl")?.addEventListener("click",()=>window.MathEvoSujets.importUrl($("#examSubjectUrl").value));
 $("#examSubjectUrl")?.addEventListener("keydown",event=>{if(event.key==="Enter")window.MathEvoSujets.importUrl(event.target.value);});
 $("#examSubjectFile")?.addEventListener("change",event=>{const file=event.target.files?.[0];if(file)window.MathEvoSujets.importFile(file);event.target.value="";});
 $("#examAnswer")?.addEventListener("input",event=>{state.examDraft=event.target.value;persistSoon();});
 $("#examCopyFile")?.addEventListener("change",async event=>{const file=event.target.files?.[0];if(!file)return;if(file.size>8*1024*1024){toast("Photo limitée à 8 Mo.");event.target.value="";return;}try{pendingExamCopyImage=await resizeImage(file);$("#examCopyStatus").textContent=file.name+" · prête";}catch(error){pendingExamCopyImage=null;toast("Impossible de lire cette photo.");}});
 $("#submitExamPhoto")?.addEventListener("click",submitExamPhoto);
 $("#generateColle")?.addEventListener("click",startColle);
 $("#colleAnswer")?.addEventListener("input",event=>{state.colleDraft=event.target.value;persistSoon();});
 $("#submitColle")?.addEventListener("click",submitColle);
 const requested=location.hash==="#account"?null:viewFromHash();
 // Les autres pages sont dessinées quand on les ouvre (« go ») : le démarrage n'attend que l'accueil.
 renderDashboard();go("home",{history:false});typeset(document.body);
 if(requested&&requested!=="home")go(requested,{history:false});
 window.addEventListener("popstate",()=>go(viewFromHash()||"home",{history:false}));
 window.addEventListener("pagehide",flushPending);
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flushPending();});
 window.addEventListener("storage",event=>{if(event.key===STORE.KEY){reloadState();toast("Progression mise à jour depuis un autre onglet.");}});
 document.addEventListener("maths2:state-replaced",()=>reloadState());
 if(loaded.problem)toast(loaded.problem==="unreadable"?"Ta sauvegarde locale était illisible : une copie a été mise de côté sur cet appareil.":"Le stockage de ce navigateur pose problème : exporte régulièrement tes données.");
  $("#appSplash")?.classList.add("done");
 if("serviceWorker" in navigator){navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(reg=>reg.update()).catch(()=>{});}
}
window.MathEvoPrefs.onChange(()=>{if(state.adaptive)renderDashboard();});
 document.addEventListener("maths2:profile-updated",()=>renderDashboard());
let lastPremium=false; // au démarrage, le compte confirme presque toujours l'état déjà affiché : inutile de tout redessiner
document.addEventListener("maths2:subscription-updated",()=>{renderTutorGate();if(premiumNow()===lastPremium)return;lastPremium=premiumNow();if(state.adaptive)renderDashboard();if($("#view-exercises")?.classList.contains("active"))renderExercises();if($("#view-progress")?.classList.contains("active"))renderProgress();});
 window.MathEvoCoachBridge={state:()=>state,topics:()=>TOPICS,exercises:()=>EXERCISES,mastered:id=>mastered(id),level:()=>myLevel(),save:()=>save(),toast:t=>toast(t),typeset:el=>typeset(el),openTopic:id=>openThemePage(id,"course"),openExercise:id=>{go("exercises");openExercise(id);},firstName:()=>{try{return String(JSON.parse(localStorage.getItem("maths2_profile_v1")||"{}").firstName||"").trim();}catch{return "";}},dueTopics:()=>dueTopics()};
 window.MathEvoNav={go:(view,options)=>go(view,options),openExercise:id=>openExercise(id),exerciseLevelOf:e=>exerciseLevelOf(e),solved:()=>state.solved||[]};document.addEventListener("DOMContentLoaded",init);
})();