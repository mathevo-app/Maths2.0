/* Rendu des textes et des formules (MathJax). Aucune dépendance à l'état de l'application. */
(() => {
"use strict";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mathMap={"ℝ":"\\mathbb{R}","ℕ":"\\mathbb{N}","ℤ":"\\mathbb{Z}","ℚ":"\\mathbb{Q}","ℂ":"\\mathbb{C}","∈":"\\in ","∉":"\\notin ","∋":"\\ni ","∀":"\\forall ","∃":"\\exists ","⇒":"\\Rightarrow ","⇔":"\\Leftrightarrow ","⇐":"\\Leftarrow ","→":"\\to ","←":"\\leftarrow ","↔":"\\leftrightarrow ","↦":"\\mapsto ","≤":"\\leq ","≥":"\\geq ","≠":"\\neq ","≈":"\\approx ","≡":"\\equiv ","≅":"\\cong ","≪":"\\ll ","≫":"\\gg ","∞":"\\infty ","∑":"\\sum ","∏":"\\prod ","∫":"\\int ","∮":"\\oint ","∬":"\\iint ","∭":"\\iiint ","√":"\\sqrt{}","∛":"\\sqrt[3]{}","∜":"\\sqrt[4]{}","∂":"\\partial ","∇":"\\nabla ","λ":"\\lambda ","μ":"\\mu ","ε":"\\varepsilon ","π":"\\pi ","θ":"\\theta ","α":"\\alpha ","β":"\\beta ","γ":"\\gamma ","δ":"\\delta ","ρ":"\\rho ","σ":"\\sigma ","τ":"\\tau ","φ":"\\varphi ","ω":"\\omega ","Ω":"\\Omega ","Γ":"\\Gamma ","Π":"\\Pi ","Σ":"\\Sigma ","Φ":"\\Phi ","Ψ":"\\Psi ","Δ":"\\Delta ","ℓ":"\\ell ","×":"\\times ","·":"\\cdot ","÷":"\\div ","±":"\\pm ","−":"-","∝":"\\propto ","∼":"\\sim ","⊥":"\\perp ","∧":"\\land ","∨":"\\lor ","¬":"\\neg ","⊗":"\\otimes ","⊕":"\\oplus ","‖":"\\Vert ","∥":"\\parallel ","∩":"\\cap ","∪":"\\cup ","∖":"\\setminus ","⊂":"\\subset ","⊆":"\\subseteq ","⊃":"\\supset ","⊇":"\\supseteq ","∅":"\\varnothing ","∴":"\\therefore ","∵":"\\because ","∠":"\\angle ","°":"^{\\circ}","′":"^{\\prime}","″":"^{\\prime\\prime}","∣":"\\mid ","∤":"\\nmid ","⊤":"\\top ","⊢":"\\vdash ","⊨":"\\models ","↪":"\\hookrightarrow ","⟼":"\\longmapsto ","⟨":"\\langle ","⟩":"\\rangle "};
const subMap={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","ₐ":"a","ₑ":"e","ₕ":"h","ᵢ":"i","ⱼ":"j","ₖ":"k","ₗ":"l","ₘ":"m","ₙ":"n","ₒ":"o","ₚ":"p","ᵣ":"r","ₛ":"s","ₜ":"t"};
const supMap={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-","⁼":"=","ⁱ":"i","ⁿ":"n","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵈ":"d","ᵉ":"e","ᶠ":"f","ᵍ":"g","ʰ":"h","ʲ":"j","ᵏ":"k","ˡ":"l","ᵐ":"m","ᵒ":"o","ᵖ":"p","ʳ":"r","ˢ":"s","ᵗ":"t","ᵘ":"u","ᵛ":"v","ʷ":"w","ˣ":"x","ʸ":"y","ᶻ":"z"};
const mathSpecial=/[=^₀-₉ₐ-ₜ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼ⁱⁿᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻℝℕℤℚℂ∈∉∋∀∃⇒⇔⇐→←↔↦≤≥≠≈≡≅≪≫∞∑∏∫∮∬∭√∛∜∂∇λμεπθαβγδρστφωΩΓΠΣΦΨΔℓ×·÷±−∝∼⊥∧∨¬⊗⊕‖∥∩∪∖⊂⊆⊃⊇∅∴∵∠°′″∣∤⊤⊢⊨↪⟼⟨⟩]/u;
/* Une racine écrite en texte (« √(a²+b²) », « √3 ») devient \sqrt{…} : la barre couvre toute l'expression.
   Le résultat ne contient aucune espace, pour rester dans le même fragment que ce qui l'entoure. */
const unscript=t=>t.replace(/([A-Za-z])([₀-₉ₐ-ₜ]+)/gu,(_,v,sub)=>v+"_{"+[...sub].map(c=>subMap[c]||c).join("")+"}")
 .replace(/([A-Za-z0-9})\]|])([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼ⁱⁿᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ]+)/gu,(_,v,sup)=>v+"^{"+[...sup].map(c=>supMap[c]||c).join("")+"}");
const command=c=>mathMap[c]?mathMap[c].replace(/ $/,"{}"):c;
function radicals(value){
 let out="",i=0;
 while(i<value.length){
  const c=value[i];
  if(c!=="√"&&c!=="∛"){out+=c;i++;continue;}
  let j=i+1;while(value[j]===" ")j++;
  let inner="",end=0;
  const open=value[j],close=open==="("?")":open==="⟨"?"⟩":null;
  if(close){
   let depth=0;
   for(let k=j;k<value.length;k++){
    if(value[k]===open)depth++;
    else if(value[k]===close&&--depth===0){inner=open==="("?value.slice(j+1,k):value.slice(j,k+1);end=k+1;break;}
   }
  }else{
   const plain=/^(\d+(?:[.,]\d+)?|[A-Za-zΑ-Ωα-ω])[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]*/u.exec(value.slice(j));
   if(plain){inner=plain[0];end=j+plain[0].length;}
  }
  if(!end){out+=c;i++;continue;}
  const body=[...unscript(radicals(inner).replace(/\s+/g,""))].map(command).join("").replace(/(\d),(\d)/g,"$1{,}$2");
  out+=(c==="∛"?"\\sqrt[3]{":"\\sqrt{")+body+"}";
  i=end;
 }
 return out;
}
// Les textes sans LaTeX passent par le détecteur de formules (formules.js) ; ceux qui en contiennent déjà gardent l'ancienne conversion.
const langue=()=>document.documentElement.lang||"fr";
function mathifySegment(value,formuleAvant=false){
 if(window.MathEvoFormules&&!/\\[A-Za-z(\[]/.test(value))return window.MathEvoFormules.enFormules(value,{formuleAvant,langue:langue()});
 const token=/[A-Za-z0-9₀-₉ₐ-ₜ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼ⁱⁿᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻℝℕℤℚℂ∈∉∋∀∃⇒⇔⇐→←↔↦≤≥≠≈≡≅≪≫∞∑∏∫∮∬∭√∛∜∂∇λμεπθαβγδρστφωΩΓΠΣΦΨΔℓ×·÷±−∝∼⊥∧∨¬⊗⊕‖∥∩∪∖⊂⊆⊃⊇∅∴∵∠°′″∣∤⊤⊢⊨↪⟼⟨⟩=+*\\/^_.,:<>|(){}-]+/gu;
 return radicals(value).replace(token,part=>{
  mathSpecial.lastIndex=0;
  if(!mathSpecial.test(part)&&!part.includes("\\sqrt"))return part;
  let t=part.replace(/([A-Za-z])([₀-₉ₐ-ₜ]+)/gu,(_,v,sub)=>v+"_{"+[...sub].map(c=>subMap[c]||c).join("")+"}");
  t=t.replace(/([A-Za-z0-9})\]|])([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼ⁱⁿᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ]+)/gu,(_,v,sup)=>v+"^{"+[...sup].map(c=>supMap[c]||c).join("")+"}");
  t=t.replace(/([ℝℕℤℚℂ])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/gu,(_,v,sup)=>(mathMap[v]||v)+"^{"+[...sup].map(c=>supMap[c]||c).join("")+"}");
  t=[...t].map(c=>mathMap[c]||c).join("");
  return "\\("+t+"\\)";
 });
}
function mathifyTextNodes(root){
 if(!root||!document.createTreeWalker)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];
 while(walker.nextNode()){
  const n=walker.currentNode,p=n.parentElement;
  if(!p||p.closest(".sidebar,.topbar,.dv-tabbar,.founder-badge,.subscription-price,.pv-pr,.pv-price,.avatar,mjx-container,script,style,textarea,pre,code,input,option,.course-back,.exercise-back,.plan-btn,.course-page-foot,.tq-keys,.tq-ecran,.mp,.tq-aide-saisie,kbd,.studio-tete,.sujet-liens,.sujet-cartes,.pv-plans,.pv-compare,.pv-derive,.subscription-card,.ac-fenetre,#suiviRoot"))continue; // « un jeu en 3D » n’est pas une formule
  nodes.push(n);
 }
 const delimiters=/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g;
 const looksLikeProse=value=>/[A-Za-zÀ-ÿ]{3,}\s+[A-Za-zÀ-ÿ]{3,}/u.test(value);
 for(const n of nodes){
  // Normalise les délimiteurs LaTeX doublés sans modifier les \\ de mise en page.
  let raw=(n.nodeValue||"").replace(/(?:\\){2,}(?=[()]|\[|\])/g,"\\");
  // Répare les commandes LaTeX collées à leur variable (ex. \\nablaf, \\omegat).
  raw=raw.replace(/\\(exists|omega|nabla)(?=[A-Za-z])/g,"\\$1 ");
  // Les fragments courts non délimités contenant ces commandes sont mathématiques.
  if(!/(?:\$\$|\$[^$\n]+\$|\\\(|\\\[)/.test(raw)){
   raw=raw.replace(/\\(exists|omega|nabla)\s+([A-Za-z])\b/g,(_,cmd,v)=>"\\("+"\\"+cmd+" "+v+"\\)");
  }
  mathSpecial.lastIndex=0;
  const hasMathSymbol=mathSpecial.test(raw)||/(?:^|[^A-Za-zÀ-ÿœ'’-])[A-Za-z](?![A-Za-zÀ-ÿœ'’])/.test(raw);
  if(!hasMathSymbol&&!/(?:\$\$|\$[^$\n]+\$|\\\(|\\\[)/.test(raw))continue;
  const parts=raw.split(delimiters);
  n.nodeValue=parts.map((part,i)=>{
   if(i%2===0)return mathifySegment(part,i>0);
   let formula=part;
   let display=false;
   if(formula.startsWith("$$")&&formula.endsWith("$$")){display=true;formula=formula.slice(2,-2);}
   else if(formula.startsWith("$")&&formula.endsWith("$"))formula=formula.slice(1,-1);
   else if(formula.startsWith("\\[")&&formula.endsWith("\\]")){display=true;formula=formula.slice(2,-2);}
   else if(formula.startsWith("\\(")&&formula.endsWith("\\)"))formula=formula.slice(2,-2);
   // Un énoncé entier reste du texte ; seuls les fragments mathématiques sont convertis.
   // Une formule LaTeX contenant des commandes ne doit jamais être reclassée en prose.
   if(looksLikeProse(formula)&&!/\\[A-Za-z]+/.test(formula))return mathifySegment(formula);
   formula=formula.replace(/\\(exists|omega|nabla)(?=[A-Za-z])/g,"\\$1 ");
   formula=formula.replace(/\]\s*-\s*(\\infty|\d|[a-z](?![a-z]))/g,"]{-}$1"); // « ]−∞ ; 2] » : un signe, pas une soustraction
   // Les vecteurs identifiés par leur notation sont affichés en colonnes plutôt qu'en tuples horizontaux.
   formula=formula.replace(/((?:\\(?:vec|overrightarrow)\{[^}]+\}|\\operatorname\{proj\}_{[^}]+}\([^)]*\)|(?:u|v|w|e|q)(?:_?\{?[0-9]+\}?|[₀-₉])?))\s*=\s*\(([^(),]+),\s*([^(),]+)(?:,\s*([^(),]+))?\)/g,(match,v,a,b,c,at,whole)=>!v.startsWith("\\")&&/[A-Za-z]/.test(whole[at-1]||"")?match:v+"=\\begin{pmatrix}"+a.trim()+"\\\\"+b.trim()+(c?"\\\\"+c.trim():"")+"\\end{pmatrix}");
   return display?"\\["+formula+"\\]":"\\("+formula+"\\)";
  }).join("");
 }
}
const typeset=el=>{
 if(!el)return Promise.resolve();
 const ready=window.__mathJaxReady||Promise.resolve(window.MathJax||null);
 return ready.then(mj=>{
  if(el.isConnected===false)return;
  mathifyTextNodes(el);
  if(!mj?.typesetPromise){console.error("MathJax n'est pas disponible : les formules ne peuvent pas être rendues.");return;}
  try{mj.typesetClear?.([el]);}catch(e){}
  return mj.typesetPromise([el]).then(()=>{colle(el);ajuste(el);});
 }).catch(error=>console.error("Erreur de rendu LaTeX :",error));
};
/* Une ponctuation ne passe jamais seule à la ligne après une formule : elle y reste attachée. */
const colle=el=>{
 el.querySelectorAll("mjx-container").forEach(m=>{
  const suite=m.nextSibling;if(m.getAttribute("display")==="true"||m.parentElement?.classList.contains("nb")||suite?.nodeType!==3)return;
  const signe=/^(?:[.,;:!?)\]»…]+|[ \u00a0\u202f][?!:;»])/.exec(suite.nodeValue);if(!signe)return;
  const span=document.createElement("span");span.className="nb";suite.nodeValue=suite.nodeValue.slice(signe[0].length);m.before(span);span.append(m,signe[0]);
 });
};
/* Une formule plus large que son cadre passe à la ligne devant ses signes (lignes.js). S'il n'y a rien à couper, elle est un peu
   réduite sur téléphone, puis elle défile. Les morceaux qui dépassent encore sont recoupés au tour suivant. */
const SOURCES=new WeakMap(),FIXES=".schema,.tq-keys,.tq-ecran,.mp,.flashcard-face,.ctl-frise,button .sl";
const largeur=m=>m.querySelector("svg")?.getBoundingClientRect().width||0,deborde=m=>{const place=m.clientWidth;return place>40&&largeur(m)>place+1;};
function decoupe(m,source){
 const {tex,metriques,centree,niveau=0}=source,compose=morceau=>{const {em,ex,containerWidth,lineWidth,scale}=metriques;return window.MathJax.tex2svg(morceau,{display:centree,em,ex,containerWidth,lineWidth,scale});};
 if(centree){
  for(let n=niveau+1;n<=4;n++){const lignes=window.MathEvoLignes.empile(tex,n);if(!lignes)continue;const neuf=compose(lignes);SOURCES.set(neuf,{...source,niveau:n});m.replaceWith(neuf);return[neuf];}
  return null;
 }
 const morceaux=window.MathEvoLignes.coupe(tex);if(!morceaux)return null;
 const neufs=morceaux.map(x=>{const neuf=compose(x);SOURCES.set(neuf,{tex:x,metriques,centree});return neuf;}),ancre=m.parentElement.classList.contains("nb")?m.parentElement:m;
 neufs.slice(0,-1).forEach(neuf=>ancre.before(neuf," "));m.replaceWith(neufs.at(-1));
 return neufs;
}
const ajuste=el=>{
 if(!el?.isConnected||!window.MathJax?.tex2svg||!window.MathEvoLignes)return;
 let liste=[...el.querySelectorAll("mjx-container")].filter(m=>!m.closest(FIXES)),origine=null;const restes=[];
 for(let tour=0;tour<6;tour++){
  const larges=liste.filter(deborde);if(!larges.length)break;
  origine??=new Map(window.MathJax.startup.document.getMathItemsWithin([el]).map(i=>[i.typesetRoot,{tex:i.math,metriques:i.metrics,centree:i.display}]));
  liste=larges.flatMap(m=>{
   const source=SOURCES.get(m)||origine.get(m);let neufs=null;
   try{neufs=source&&decoupe(m,source);}catch(error){/* la formule d'origine reste affichée */}
   if(!neufs)restes.push(m);return neufs||[];
  });
 }
 if(window.innerWidth<720)restes.filter(deborde).map(m=>[m,m.clientWidth/largeur(m)]).forEach(([m,part])=>{const taille=parseFloat(m.style.fontSize)||100;m.style.fontSize=Math.max(Math.min(taille,75),Math.floor(taille*part)-1)+"%";});
};
// Un texte replié n'a pas de largeur : il est ajusté quand on l'ouvre, et l'écran affiché l'est à nouveau quand on tourne le téléphone.
let tourne=0;if(window.addEventListener){document.addEventListener("toggle",event=>{if(event.target.open)ajuste(event.target);},true);window.addEventListener("resize",()=>{clearTimeout(tourne);tourne=setTimeout(()=>ajuste(document.querySelector(".view.active")),250);});}
const typesetExercise=el=>{
 if(!el)return Promise.resolve();
 const ready=window.__mathJaxReady||Promise.resolve(window.MathJax||null);
 return ready.then(mj=>{
  if(el.isConnected===false)return;
  if(!mj?.typesetPromise){console.error("MathJax indisponible : rendu des exercices impossible.");return;}
  try{mj.typesetClear?.([el]);}catch(e){}
  return mj.typesetPromise([el]).then(()=>{colle(el);ajuste(el);});
 }).catch(error=>console.error("Erreur MathJax dans un exercice :",error));
};
const richText=value=>insecables(esc(value)).replace(/^#{1,6}[ \t]+(.+)$/gm,'<h3 class="chat-response-heading">$1</h3>').replace(/\*\*(.+?)\*\*/gs,"<strong>$1</strong>").replace(/\n{2,}/g,"</p><p>").replace(/\n/g,"<br>");
const lessonText=value=>{
 const inline=part=>insecables(esc(part)).replace(/\*\*(.+?)\*\*/gs,"<strong>$1</strong>").replace(/\n/g,"<br>");
 const blocks=String(value??"").trim().split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);
 return blocks.map(block=>{
  const heading=block.match(/^#{1,4}\s+(.+)$/);
  if(heading)return '<h4 class="lesson-inline-heading">'+inline(heading[1])+'</h4>';
  const lines=block.split("\n");
  if(lines.every(line=>/^\s*[-•]\s+/.test(line)))return '<ul>'+lines.map(line=>'<li>'+inline(line.replace(/^\s*[-•]\s+/,""))+'</li>').join("")+'</ul>';
  return '<p>'+inline(block)+'</p>';
 }).join("");
};
// Les formules brutes sont converties après insertion dans le DOM par mathifyTextNodes.
const proofMarkup=value=>{
 const steps=String(value??"").trim().split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean);
 if(!steps.length)return "";
 return '<ol class="proof-steps">'+steps.map((step,i)=>{
  const heading=step.match(/^\*\*(.+?)\.\*\*\s*([\s\S]*)$/);
  return '<li class="proof-step"><span class="proof-step-index">'+String(i+1).padStart(2,"0")+'</span><div class="proof-step-content">'+(heading?'<b class="proof-step-title">'+richText(heading[1])+'</b>':'')+richText(heading?heading[2]:step)+'</div></li>';
 }).join("")+'</ol>';
};

// Espaces insécables du français : jamais un « ? » ou un « : » seul en début de ligne. Les formules ne sont pas touchées.
const insecables=html=>html.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g).map((part,i)=>i%2?part:part.replace(/ (?=[?!:;»%€])/g,"\u00a0").replace(/« /g,"«\u00a0")).join("");
// Programme : ⟦ligne⏎ligne⟧ est affiché tel quel, sans conversion mathématique.
const codeBlock=code=>'<pre class="code">'+esc(code.replace(/⏎/g,"\n"))+'</pre>';
const exerciseRichText=value=>{
 const text=String(value??"");
 if(text.includes("⟦"))return text.split(/(⟦[^⟧]*⟧)/).map(part=>part.startsWith("⟦")?codeBlock(part.slice(1,-1)):exerciseRichText(part.trim())).join("");
 const raw=String(value??"").replace(/(?:\\){2,}(?=[()[\]])/g,"\\");
 const delimiters=/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g;
 const parts=raw.split(delimiters);
 const html=parts.map((part,i)=>{
  if(i%2===1){
   let formula=part,display=false;
   if(formula.startsWith("$$")&&formula.endsWith("$$")){display=true;formula=formula.slice(2,-2);}
   else if(formula.startsWith("$")&&formula.endsWith("$"))formula=formula.slice(1,-1);
   else if(formula.startsWith("\\[")&&formula.endsWith("\\]")){display=true;formula=formula.slice(2,-2);}
   else if(formula.startsWith("\\(")&&formula.endsWith("\\)"))formula=formula.slice(2,-2);
   formula=formula.replace(/\\(exists|omega|nabla)(?=[A-Za-z])/g,"\\$1 ");
   formula=formula.replace(/\]\s*-\s*(\\infty|\d|[a-z](?![a-z]))/g,"]{-}$1"); // « ]−∞ ; 2] » : un signe, pas une soustraction
   formula=formula.replace(/((?:\\(?:vec|overrightarrow)\{[^}]+\}|\\operatorname\{proj\}_{[^}]+}\([^)]*\)|(?:u|v|w|e|q)(?:_?\{?[0-9]+\}?|[₀-₉])?))\s*=\s*\(([^(),]+),\s*([^(),]+)(?:,\s*([^(),]+))?\)/g,(match,v,a,b,c,at,whole)=>!v.startsWith("\\")&&/[A-Za-z]/.test(whole[at-1]||"")?match:v+"=\\begin{pmatrix}"+a.trim()+"\\\\"+b.trim()+(c?"\\\\"+c.trim():"")+"\\end{pmatrix}");
   // La formule est échappée : un « < » ne doit jamais être lu comme une balise HTML.
   return esc(display?"\\["+formula+"\\]":"\\("+formula+"\\)");
  }
  return esc(mathifySegment(part,i>0));
 }).join("").replace(/\*\*(.+?)\*\*/gs,"<strong>$1</strong>");
 return html.trim()?"<p>"+insecables(html).replace(/\n{2,}/g,"</p><p>").replace(/\n/g," ")+"</p>":"";
};

// Texte d'interface (libellés, consignes) : formules en LaTeX, prêtes à être composées.
// Une formule déjà écrite entre \( et \) reste telle quelle ; seul le texte autour est analysé.
const mathText=value=>insecables(String(value??"").split(/(\\\([\s\S]*?\\\))/).map((part,i)=>esc(i%2?part:mathifySegment(part,i>0))).join(""));

// Symboles décoratifs des cartes (∫, ∑, ℙ…) : le vrai caractère LaTeX, dès que MathJax est prêt.
const GLYPHES={"∑":"\\sum","∫":"\\int","ℙ":"\\mathbb{P}","ℂ":"\\mathbb{C}","π":"\\pi","∞":"\\infty"};
const glyphes=()=>document.querySelectorAll(".course-theme-symbol,.course-symbol,.pv-glyph").forEach(e=>{const tex=GLYPHES[e.textContent.trim()];if(tex&&!e.firstElementChild)try{const node=window.MathJax.tex2svg(tex,{display:false});node.querySelector("mjx-assistive-mml")?.remove();e.replaceChildren(node);}catch(error){/* le caractère d'origine reste affiché */}});
if(window.MutationObserver)(window.__mathJaxReady||Promise.resolve()).then(()=>{let attente=0;const plusTard=()=>{if(!attente)attente=requestAnimationFrame(()=>{attente=0;glyphes();});};plusTard();new MutationObserver(plusTard).observe(document.body,{childList:true,subtree:true});});

window.MathEvoRender=Object.freeze({ajuste,mathText,mathifySegment,esc,mathifyTextNodes,typeset,typesetExercise,richText,lessonText,proofMarkup,exerciseRichText});
})();
