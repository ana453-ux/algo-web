/* Algo — interface : éditeur, coloration, tiroir, menu, exemples, console, paramètres */
const $=s=>document.querySelector(s);
const IC={bug:"M20 8h-2.81c-.45-.78-1.07-1.45-1.82-1.96L17 4.41 15.59 3l-2.17 2.17C12.96 5.06 12.49 5 12 5c-.49 0-.96.06-1.41.17L8.41 3 7 4.41l1.62 1.63C7.88 6.55 7.26 7.22 6.81 8H4v2h2.09c-.05.33-.09.66-.09 1v1H4v2h2v1c0 .34.04.67.09 1H4v2h2.81c1.04 1.79 2.97 3 5.19 3s4.15-1.21 5.19-3H20v-2h-2.09c.05-.33.09-.66.09-1v-1h2v-2h-2v-1c0-.34-.04-.67-.09-1H20V8zm-6 8h-4v-2h4v2zm0-4h-4v-2h4v2z",stop:"M6 6h12v12H6z",reload:"M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",imp:"M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-8v2h8v14z",menu:"M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",play:"M8 5v14l11-7z",save:"M17 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z",dots:"M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",back:"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",search:"M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",plus:"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",copy:"M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z",chev:"M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z",dot3:"M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"};
Object.assign(IC,{table:"M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM8 20H4v-4h4v4zm0-6H4v-4h4v4zm0-6H4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4z",step:"M3 13a9 9 0 0 1 16-5.6V4h2v7h-7V9h3.6A7 7 0 0 0 5 13zM12 16.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z",cont:"M5 5h2.5v14H5zM10 5v14l11-7z",tab:"M11.59 7.41L15.17 11H1v2h14.17l-3.58 3.59L13 18l6-6-6-6-1.41 1.41zM20 6v12h2V6h-2z",right:"M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z",star:"M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",code:"M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z",term:"M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10zm-2-1h-6v-2h6v2zM7.5 17l-1.41-1.41L8.67 13l-2.59-2.59L7.5 9l4 4-4 4z",gear:"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"});
const ic=(n,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="currentColor"><path d="${IC[n]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=ic(e.dataset.i));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

const SD={fs:16,cfs:15,th:'auto',wrap:true,ac:true,ai:true,ap:true,hl:true,aclose:true,keys:true,dbgvars:false,cs:false,defaults:true,base:1};
let S={...SD},LH=21;
try{Object.assign(S,JSON.parse(localStorage.getItem('algo_set')||'{}'))}catch{/* stockage indisponible */}

const BP=new Set();
const gutHtml=(n,cur)=>Array.from({length:n},(_,i)=>{const l=i+1;return BP.has(l)?`<span class="bp">${l}</span>`:cur===l?`<b class="cur">${l}</b>`:l}).join('\n');

/* ---------- Coloration ---------- */
const KW=/^(algorithme|variables?|constantes?|d[ée]but|fin|si|alors|sinon|finsi|tantque|faire|fintantque|pour|de|à|pas|finpour|r[ée]p[ée]ter|selon|autre|finselon|et|ou|non|div|mod|vrai|faux|tableau|fonction|proc[ée]dure|finfonction|finproc[ée]dure|retourner|retourne|renvoyer|var|sortir|jusqua)$/i;
const TY=/^(entier|r[ée]el|cha[iî]ne|caract[èe]re|bool[ée]en)$/i;
const FN=/^([ée]crire|ecrireln|afficher|afficherln|lire|long|longueur|taille|racine|abs|ent|arrondi|plafond|tronc|puissance|al[ée]a|al[ée]atoire|sin|cos|tan|exp|ln|log|majuscule|minuscule|sous_?chaine|pos|position|concat|valeur|carac|chr|ascii|ord|min|max|pgcd|ppcm)$/i;
function hl(t){const re=/(\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*)|(jusqu['’][àa])|("[^"\n]*"?|'[^'\n]*'?)|(\d+(?:\.\d+)?)|([A-Za-zÀ-ÿ_][\wÀ-ÿ]*)|(<-|<=|>=|<>|&&|\|\||[-+*/^<>=&|!%])/g;let o='',i=0,m;
while((m=re.exec(t))){o+=esc(t.slice(i,m.index));i=re.lastIndex;let c;
if(m[1])c='cm';else if(m[2])c='kw';else if(m[3])c='st';else if(m[4])c='nm';else if(m[5]){const w=m[5];c=KW.test(w)?'kw':TY.test(w)?'ty':FN.test(w)?'fn':null}else c='op';
o+=c?`<span class="${c}">${esc(m[0])}</span>`:esc(m[0])}
return o+esc(t.slice(i))+'\n'}

/* ---------- Éditeur ---------- */
const ta=$('#ta');
const TPL='Algorithme nom\n\nVariable\n  a: Réel\nDébut\n  \nFin\n';
const CARRE='Algorithme carré\n\nVariable\n  a: Réel\n  carré: Réel\nDébut\n  Afficher("Entrez un nombre: ")\n  lire(a)\n  carré <- (a^2)\n  afficher("Le carré est: ", carré)\nFin\n';
let hist=[],hi=-1,dirty=false,cur=null,tmr;
function render(){const v=ta.value;$('#hl').innerHTML=S.hl?hl(v):esc(v)+'\n';$('#gut').innerHTML=gutHtml(v.split('\n').length+1)}
function snap(){if(hist[hi]!==ta.value){hist=hist.slice(0,hi+1);hist.push(ta.value);hi=hist.length-1}}
function setCode(v,reset){if(reset)BP.clear();ta.value=v;render();if(reset){hist=[v];hi=0;dirty=false}else{snap();dirty=true}updSave()}
function updSave(){$('#bSave').style.opacity=dirty?1:.4}
ta.addEventListener('input',()=>{clearErr();render();suggest();dirty=true;updSave();clearTimeout(tmr);tmr=setTimeout(snap,500);caretVisible()});
ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();newline()}});
ta.addEventListener('beforeinput',e=>{if(e.inputType==='insertText'&&e.data&&e.data.length===1&&pairIns(e.data))e.preventDefault()});
ta.addEventListener('blur',()=>{$('#sugg').hidden=true});
ta.addEventListener('focus',suggest);
/* Auto-indentation, auto-fermeture, paires automatiques, suggestions */
const OPEN=[[/^si\b.*\balors$/i,'finsi'],[/^tantque\b.*\bfaire$/i,'fintantque'],[/^pour\b.*\bfaire$/i,'finpour'],[/^r[ée]p[ée]ter$/i,"jusqu'à "],[/^selon\b/i,'finselon'],[/^d[ée]but$/i,'Fin'],[/^sinon$/i,null],[/^variables?$/i,null]];
function newline(){const p=ta.selectionStart,v=ta.value,ls=v.lastIndexOf('\n',p-1)+1,line=v.slice(ls,p),code=line.replace(/\/\/.*$/,'').trim();
const ind=S.ai?line.match(/^\s*/)[0]:'',o=OPEN.find(([re])=>re.test(code)),extra=S.ai&&o?'  ':'',close=o?o[1]:null;
if(S.aclose&&close){const rest=v.slice(p).trimStart().toLowerCase(),k=close.trim().toLowerCase();
const done=close==='Fin'?/^\s*fin\s*$/im.test(v.slice(p)):rest.startsWith(k);
if(!done){ins('\n'+ind+extra+'\n'+ind+close);const pos=p+1+ind.length+extra.length;ta.setSelectionRange(pos,pos);return}}
ins('\n'+ind+extra)}
const PAIRS={'(':')','[':']','{':'}','"':'"',"'":"'"};
function pairIns(ch){if(!S.ap)return false;const p=ta.selectionStart,q=ta.selectionEnd,v=ta.value;
if(')]}"\''.includes(ch)&&p===q&&v[p]===ch){ta.setSelectionRange(p+1,p+1);return true}
if(!PAIRS[ch])return false;
if((ch==='"'||ch==="'")&&/[\wÀ-ÿ]/.test(v[p-1]||''))return false;
const sel=v.slice(p,q);ins(ch+sel+PAIRS[ch]);ta.setSelectionRange(p+1,p+1+sel.length);return true}
const WORDS="Algorithme Variable Constante Début Fin si alors sinon finsi tantque faire fintantque pour de à pas finpour répéter jusqu'à selon autre finselon Fonction FinFonction Procédure FinProcédure retourner sortir ecrire ecrireln afficher lire entier réel chaîne caractère booléen tableau long racine abs majuscule minuscule".split(' ');
function suggest(){const box=$('#sugg');box.textContent='';if(!S.ac||document.activeElement!==ta){box.hidden=true;return}
const w=(ta.value.slice(0,ta.selectionStart).match(/[A-Za-zÀ-ÿ_]{2,}$/)||[''])[0];
const m=w?WORDS.filter(k=>norm(k).startsWith(norm(w))&&norm(k)!==norm(w)).slice(0,8):[];
box.hidden=!m.length;
m.forEach(k=>{const b=document.createElement('button');b.type='button';b.textContent=k;
b.addEventListener('pointerdown',ev=>{ev.preventDefault();const p=ta.selectionStart;ta.setSelectionRange(p-w.length,p);ins(k)});box.appendChild(b)})}
function ins(s){ta.focus();ta.setRangeText(s,ta.selectionStart,ta.selectionEnd,'end');ta.dispatchEvent(new Event('input'))}
document.querySelectorAll('#keys button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();const k=b.dataset.k;ta.focus();
if(k==='L')ta.selectionStart=ta.selectionEnd=Math.max(0,ta.selectionStart-1);else if(k==='R')ta.selectionStart=ta.selectionEnd=ta.selectionEnd+1;else if(!pairIns(k))ins(k)}));
$('#ed').addEventListener('click',e=>{if(e.target===$('#ed'))ta.focus()});
function undo(){clearTimeout(tmr);snap();if(hi>0){hi--;ta.value=hist[hi];render();dirty=true;updSave()}}
function redo(){if(hi<hist.length-1){hi++;ta.value=hist[hi];render();dirty=true;updSave()}}
if(window.visualViewport){const f=()=>{document.body.style.height=visualViewport.height+'px';scrollTo(0,0)};visualViewport.addEventListener('resize',f)}

/* ---------- Dialogues ---------- */
let dlgCancel=null;
function dlg(title,fields,btns,text){return new Promise(res=>{const d=$('#dlg'),done=r=>{$('#dlgw').hidden=true;dlgCancel=null;res(r)};
d.innerHTML=`<h3 id="dlgt">${esc(title)}</h3>${text?`<pre>${esc(text)}</pre>`:''}`;
const ins=fields.map(f=>{
if(f.check){const l=document.createElement('label');l.className='chk';const c=document.createElement('input');c.type='checkbox';c.checked=!!f.val;l.append(c,' '+f.label);d.appendChild(l);return{get:()=>c.checked}}
const i=document.createElement('input');i.type='text';i.placeholder=f.ph||'';i.setAttribute('aria-label',f.ph||title);i.value=f.val||'';
i.onkeydown=e=>{if(e.key==='Enter')bs.lastChild.click()};d.appendChild(i);return{get:()=>i.value,el:i}});
const bs=document.createElement('div');bs.className='bs';d.appendChild(bs);
btns.forEach((b,k)=>{const x=document.createElement('button');x.type='button';x.textContent=b;x.onclick=()=>done({b:k,v:ins.map(i=>i.get())});bs.appendChild(x)});
dlgCancel=()=>done({b:-1,v:[]});$('#dlgw').hidden=false;const f0=ins.find(x=>x.el);if(f0)setTimeout(()=>f0.el.focus(),50)})}
function toast(s){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=s;document.body.appendChild(t);setTimeout(()=>t.remove(),1800)}
async function copyTxt(s){try{await navigator.clipboard.writeText(s);toast('Copié')}catch{const x=document.createElement('textarea');x.value=s;x.setAttribute('readonly','');x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();try{document.execCommand('copy')}catch{/* non pris en charge */}x.remove();toast('Copié')}}

/* ---------- Enregistrement / tiroir ---------- */
let algos=[];
try{const v=JSON.parse(localStorage.getItem('algo_list')||'[]');if(Array.isArray(v))algos=v.filter(x=>x&&typeof x.code==='string')}catch{/* stockage indisponible */}
const persist=()=>{try{localStorage.setItem('algo_list',JSON.stringify(algos))}catch{/* ignoré */}};
function nameOf(c){const m=c.match(/algorithme\s+([^\s]+)/i);return m?m[1]:'sans_titre'}
function save(){if(cur){const a=algos.find(x=>x.id===cur);if(a)a.code=ta.value}
else{cur='a'+Date.now();algos.unshift({id:cur,name:nameOf(ta.value),code:ta.value})}
persist();dirty=false;updSave();toast('Enregistré');drawList()}
function drawList(){const q=norm($('#q').value||'');$('#list').innerHTML='';
algos.filter(a=>norm(a.name).includes(q)).forEach(a=>{const r=document.createElement('div');r.className='it';
r.innerHTML=`<span></span><button type="button" aria-label="Options">${ic('dot3')}</button>`;r.firstChild.textContent=a.name;
r.firstChild.onclick=()=>{cur=a.id;setCode(a.code,true);closeDrawer()};
r.lastChild.onclick=async()=>{const x=await dlg(a.name,[],['Renommer','Supprimer','Annuler']);
if(x.b===0){const n=await dlg('Renommer',[{val:a.name}],['Annuler','OK']);if(n.b===1&&n.v[0].trim()){a.name=n.v[0].trim();persist();drawList()}}
if(x.b===1&&(await dlg('Supprimer « '+a.name+' » ?',[],['Annuler','Supprimer'])).b===1){algos=algos.filter(z=>z!==a);if(cur===a.id)cur=null;persist();drawList()}};
$('#list').appendChild(r)})}
const openDrawer=()=>{drawList();$('#scrim').hidden=false;$('#drawer').classList.add('open')};
function closeDrawer(){$('#scrim').hidden=true;$('#pop').hidden=true;$('#drawer').classList.remove('open')}
$('#bMenu').onclick=openDrawer;$('#scrim').onclick=closeDrawer;
$('#bSearch').onclick=()=>{$('#q').hidden=!$('#q').hidden;if(!$('#q').hidden)$('#q').focus()};$('#q').oninput=drawList;
$('#bNew').onclick=()=>{cur=null;setCode(TPL,true);closeDrawer()};
$('#bSave').onclick=save;$('#bRun').onclick=()=>run(ta.value);

/* ---------- Menu ⋮ ---------- */

const ITEMS=[['Défaire',undo,()=>hi<=0],['Refaire',redo,()=>hi>=hist.length-1],['Copie',()=>copyTxt(ta.value)],
['Coller',async()=>{try{ins(await navigator.clipboard.readText())}catch{toast('Collez par appui long dans l’éditeur')}}],
['Effacer l’éditeur',()=>setCode('')],
['Trouver du texte',async()=>{const r=await dlg('Trouver',[{ph:'Texte'}],['Annuler','Suivant']);if(r.b===1&&r.v[0]){let i=ta.value.indexOf(r.v[0],ta.selectionEnd);if(i<0)i=ta.value.indexOf(r.v[0]);if(i<0)return toast('Introuvable');ta.focus();ta.setSelectionRange(i,i+r.v[0].length);caretVisible()}}],
['Trouver et remplacer',async()=>{const r=await dlg('Remplacer',[{ph:'Trouver'},{ph:'Remplacer par'}],['Annuler','Tout remplacer']);if(r.b===1&&r.v[0])setCode(ta.value.split(r.v[0]).join(r.v[1]))}],
['Partagez le code',async()=>{try{await navigator.share({text:ta.value})}catch(e){if(e.name!=='AbortError')copyTxt(ta.value)}}],
['Exemples',()=>{$('#ex').hidden=false}],
['Aide',()=>dlg('Aide',[],['Fermer'],AIDE)],
['Paramètres',()=>settings()],
['Envoyer à un ami',async()=>{try{await navigator.share({title:'Algo',url:location.href})}catch(e){if(e.name!=='AbortError')copyTxt(location.href)}}]];
$('#bMore').onclick=()=>{const p=$('#pop');if(!p.hidden){p.hidden=true;return}p.innerHTML='';
ITEMS.forEach(([n,f,dis])=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','menuitem');b.textContent=n;if(dis&&dis())b.disabled=true;b.onclick=()=>{p.hidden=true;f()};p.appendChild(b)});p.hidden=false;$('#scrim').hidden=false};

/* ---------- Exemples ---------- */
const EX=[
['bonjour',1,'Algorithme bonjour\nDébut\n  //affiche bonjour\n  ecrire(\'Bonjour\')\nFin'],
['lire nombre',1,'Algorithme lireNombre\nVariable\n  a: entier\nDébut\n  ecrire(\'entrez un nombre: \')\n  lire(a)\n  ecrire(\'a = \', a)\nFin'],
['équation de second degré',3,'/*Ecrire un algorithme permettant de résoudre\n une équation du second degré: ax² + bx + c = 0\n*/\nAlgorithme seconddegré\nVariable\n  a, b, c, delta: réel\nDébut\n  ecrire("Entrez a: ")\n  lire(a)\n  ecrire("Entrez b: ")\n  lire(b)\n  ecrire("Entrez c: ")\n  lire(c)\n  si (a = 0) alors\n    si (b = 0) alors\n      ecrire("Pas de solution")\n    sinon\n      ecrire("Une solution: ", -c/b)\n    finsi\n  sinon\n    delta <- b^2 - 4*a*c\n    si (delta > 0) alors\n      ecrire("Deux solutions dans R: x1 = ", (-b - racine(delta))/(2*a), " et x2 = ", (-b + racine(delta))/(2*a))\n    sinon\n      si (delta = 0) alors\n        ecrire("Solution double dans R: ", -b/(2*a))\n      sinon\n        ecrire("Pas de solution dans R")\n      finsi\n    finsi\n  finsi\nFin'],
['nom jour',2,'/*Écrivez un algorithme pour saisir le numéro du jour\ndans une semaine (1-7) et affichez le nom du jour\n*/\nAlgorithme nom_jour\nVariable\n  jour: entier\nDébut\n  ecrire("Saisir le numéro de jour : ")\n  lire(jour)\n  selon jour\n    1: ecrire(\'Lundi\')\n    2: ecrire(\'Mardi\')\n    3: ecrire(\'Mercredi\')\n    4: ecrire(\'Jeudi\')\n    5: ecrire(\'Vendredi\')\n    6: ecrire(\'Samedi\')\n    7: ecrire(\'Dimanche\')\n    autre: ecrire(\'Commande inconnue\')\n  finselon\nFin'],
['Suite de fibonacci',2,'Algorithme suiteFibonacci\nVariable\n  n, i, f, f0, f1 : entier\nDébut\n  f0 <- 0\n  f1 <- 1\n  ecrire(\'Entrez le nombre de termes: \')\n  lire(n)\n  si(n < 2) alors\n    ecrire(\'fib(\', n, \') = \', n)\n  sinon\n    pour i de 2 à n faire\n      f <- f0 + f1\n      f0 <- f1\n      f1 <- f\n    finpour\n    ecrire(\'fib(\', n, \') = \', f)\n  finsi\nFin'],
['palindrome',3,'Algorithme palindrome\nVariable\n  s: chaîne\n  i, j: entier\nDébut\n  ecrire(\'entrer une chaîne de caractères: \')\n  lire(s)\n  i <- 1\n  j <- long(s)\n  tantque(i<j et s[i] = s[j]) faire\n    i <- i + 1\n    j <- j - 1\n  fintantque\n  si (i >= j) alors\n    ecrire(\'OUI\')\n  sinon\n    ecrire(\'NON\')\n  finsi\nFin'],
['factoriel',2,'Algorithme factoriel\nVariable\n  n, i, f: entier\nDébut\n  ecrire(\'n = \')\n  lire(n)\n  f <- 1\n  pour i de 2 à n faire\n    f <- f * i\n  finpour\n  ecrire(n, \'! = \', f)\nFin']];
(function(){const b=$('#exb');EX.forEach(([name,stars,code])=>{
const d=document.createElement('div');
d.innerHTML=`<button type="button" class="card" aria-expanded="true"><span></span>${ic('chev')}</button><div class="row"><div class="stars">${ic('star',28).repeat(stars)}<span class="off">${ic('star',28).repeat(5-stars)}</span></div><button type="button" data-a="c" aria-label="Copier dans l’éditeur">${ic('copy',32)}</button><button type="button" data-a="r" aria-label="Exécuter">${ic('play',38)}</button></div><div class="code"><div class="g"></div><div>${hl(code)}</div></div>`;
d.querySelector('.card span').textContent=name;
d.querySelector('.g').textContent=Array.from({length:code.split('\n').length},(_,i)=>i+1).join('\n');
d.querySelector('.card').onclick=e=>{const c=d.querySelector('.code');c.hidden=!c.hidden;e.currentTarget.setAttribute('aria-expanded',String(!c.hidden))};
d.querySelector('[data-a=c]').onclick=()=>{cur=null;setCode(code+'\n',true);dirty=true;updSave();$('#ex').hidden=true;toast('Copié dans l’éditeur')};
d.querySelector('[data-a=r]').onclick=()=>run(code);
b.appendChild(d)})})();
$('#exBack').onclick=()=>{$('#ex').hidden=true};

/* ---------- Démarrage ---------- */
if(!algos.length){algos=[{id:'a0',name:'carré',code:CARRE}];persist()}
cur=algos[0].id;setCode(algos[0].code,true);

/* ---------- Console, débogage, paramètres, import, exemples ---------- */
let RUN=null,LAST=null;
function stopRun(silent){const r=RUN;if(r){r.stop=true;r.silent=!!silent;RUN=null;if(r.rej)r.rej('STOP')}$('#cStop').style.opacity=.3}
/* Saisie sur la ligne (commune à la console et au débogueur) */
function inlineInput(o,ty,me){return new Promise((res,rej)=>{me.rej=rej;const i=document.createElement('input');i.className='inl';i.style.width='2ch';i.setAttribute('autocapitalize','off');i.setAttribute('autocorrect','off');i.setAttribute('aria-label','Saisie');i.spellcheck=false;o.appendChild(i);i.focus();
i.oninput=()=>{i.style.width=Math.max(2,i.value.length+1)+'ch'};
i.onkeydown=e=>{if(e.key!=='Enter')return;const v=i.value;
if((ty==='i'&&!/^\s*[-+]?\d+\s*$/.test(v))||(ty==='r'&&!/^\s*[-+]?(\d+[.,]?\d*|[.,]\d+)\s*$/.test(v))){toast(ty==='i'?'Entier attendu':'Nombre attendu');return}
const s=document.createElement('span');s.className='usr';s.textContent=v+'\n';i.replaceWith(s);me.rej=null;res(v)}})}
function errMsg(e){let m=e instanceof SyntaxError?'Erreur interne : '+e.message:e.message;
m=m.replace(/\$(\S+) is not defined/,'variable « $1 » non déclarée').replace(/Maximum call stack size exceeded/,'dépassement de pile (récursion infinie ?)');
const mm=m.match(/^Ligne (\d+)/);if(mm)markErr(+mm[1]);return /^Ligne/.test(m)?m:'Erreur : '+m}
function makeIO(me,o){const put=(s,c)=>{if(!s)return;const e=document.createElement('span');if(c)e.className=c;e.textContent=s;o.appendChild(e);o.scrollTop=o.scrollHeight};
const chk=()=>{if(me.stop)throw 'STOP'};
return{put,chk,io:{W:(...a)=>{chk();put(a.map(ALG.F).join(''))},WL:(...a)=>{chk();put(a.map(ALG.F).join('')+'\n')},
Y:async()=>{chk();await new Promise(r=>setTimeout(r))},R:ty=>{chk();return inlineInput(o,ty,me)}}}}
const compileOpts=()=>({cs:S.cs,defaults:S.defaults});
async function run(code){clearErr();stopRun(true);LAST=code;const me=RUN={stop:false},o=$('#out');
$('#con').hidden=false;o.textContent='';$('#cStop').style.opacity=1;
const{put,io}=makeIO(me,o);
try{await ALG.exec(ALG.compile(code,false,compileOpts()),io,{base:S.base})}
catch(e){if(e!=='STOP')put((o.textContent===''||o.textContent.endsWith('\n')?'':'\n')+errMsg(e),'err')}
if(me.silent)return;
const t=o.textContent;put((t===''||t.endsWith('\n')?'':'\n')+'\n---------------\n[Fin de programme]\n');
if(RUN===me)RUN=null;$('#cStop').style.opacity=.3}
$('#cStop').onclick=()=>stopRun(false);
$('#cRe').onclick=()=>{if(LAST!=null)run(LAST)};
$('#cClose').onclick=()=>{stopRun(true);$('#con').hidden=true};

/* ---------- Débogueur (pas à pas) ---------- */
let DRUN=null,DCODE='',dCur=0;const DLH=21;
function dGut(cur){$('#dgut').innerHTML=gutHtml(DCODE.split('\n').length+1,cur)}
function dMark(ln){const l=$('#dline');dCur=ln;dGut(ln);if(!ln){l.hidden=true;return}
l.hidden=false;l.style.top=(ln-1)*DLH+'px';
const box=$('#dcode'),y=(ln-1)*DLH;if(y<box.scrollTop||y+DLH>box.scrollTop+box.clientHeight)box.scrollTop=Math.max(0,y-2*DLH)}
function dBtns(paused,running){$('#dStep').disabled=$('#dGo').disabled=!paused;$('#dStop').disabled=$('#dStop2').disabled=!running;$('#dRe').disabled=running}
function stopDebug(silent){const r=DRUN;if(r){r.stop=true;r.silent=!!silent;DRUN=null;if(r.rej)r.rej('STOP');if(r.step)r.step()}}
async function debugRun(code,mode='step'){clearErr();stopDebug(true);DCODE=code;TR={cols:[],rows:[],cut:false};trFirst=true;const me=DRUN={stop:false,mode},o=$('#dout');
$('#dbgv').hidden=false;o.textContent='';$('#dpre').innerHTML=S.hl?hl(code):esc(code)+'\n';dMark(0);$('#dprog').classList.remove('off');dBtns(false,true);
const{put,chk,io}=makeIO(me,o);
io.D=(ln,snap)=>{chk();traceRec(ln,snap);if(ln===0||me.mode==='trace')return;
if(me.mode==='run'){if(!BP.has(ln))return;me.mode='step'}
dMark(ln);put('>> Ligne '+ln+'\n');
if(S.dbgvars){const t=Object.entries(snap()).map(([k,v])=>k+' = '+fmtV(v)).join('   ');if(t)put(t+'\n','dv')}
dBtns(true,true);return new Promise(res=>{me.step=res})};
try{await ALG.exec(ALG.compile(code,true,compileOpts()),io,{base:S.base})}
catch(e){if(e!=='STOP')put((o.textContent===''||o.textContent.endsWith('\n')?'':'\n')+errMsg(e),'err')}
if(me.silent)return;
dMark(0);$('#dprog').classList.add('off');dBtns(false,false);if(DRUN===me)DRUN=null;if(mode==='trace')openTrace()}
$('#dStep').onclick=()=>{const r=DRUN&&DRUN.step;if(r){DRUN.step=null;dBtns(false,true);r()}};
$('#dGo').onclick=()=>{if(!DRUN)return;DRUN.mode='run';dMark(0);const r=DRUN.step;if(r){DRUN.step=null;dBtns(false,true);r()}};
$('#dStop').onclick=()=>stopDebug(false);
$('#dStop2').onclick=()=>stopDebug(false);
$('#dRe').onclick=()=>debugRun(DCODE);
$('#dBack').onclick=()=>{stopDebug(true);$('#dbgv').hidden=true};
$('#bDbg').onclick=()=>debugRun(ta.value);
/* paramètres */
const fsSt=document.createElement('style');document.head.appendChild(fsSt);
function applyS(){LH=Math.round(S.fs*1.31);
fsSt.textContent=`#hl,#ta,#gut,.code{font-size:${S.fs}px;line-height:${LH}px}#out{font-size:${S.cfs}px;white-space:${S.wrap?'pre-wrap':'pre'};overflow-x:${S.wrap?'hidden':'auto'}}`;
const r=document.documentElement;if(S.th==='auto')r.removeAttribute('data-theme');else r.dataset.theme=S.th==='clair'?'light':'dark';
document.body.classList.toggle('no-keys',!S.keys);
try{localStorage.setItem('algo_set',JSON.stringify(S))}catch{/* stockage indisponible */}}
applyS();
function caretVisible(){const ed=$('#ed'),l=ta.value.slice(0,ta.selectionStart).split('\n').length-1,y=l*LH;if(y<ed.scrollTop)ed.scrollTop=y;else if(y+2*LH>ed.scrollTop+ed.clientHeight)ed.scrollTop=y+2*LH-ed.clientHeight}
const SEC=[
{ic:'code',t:'Éditeur',items:[
['ac','sw','Autocomplete','Suggestions de mots-clés pendant la frappe'],
['ai','sw','Auto indent','Indentation automatique du code'],
['ap','sw','Auto pair','Fermeture automatique de (), [], "", \'\''],
['hl','sw','Highlight code','Coloration syntaxique'],
['aclose','sw','Auto close','Fermeture automatique : début-fin, si-finsi, …'],
['keys','sw','Liste des symboles','Afficher la liste des symboles sous l’éditeur'],
['fs','sel','Taille de police',null,[12,14,16,18,20,22,24],' sp'],
['th','sel','Thème',null,['auto','clair','sombre'],'']]},
{ic:'term',t:'Console',items:[
['cfs','sel','Taille de police',null,[12,14,15,16,18,20],' sp'],
['wrap','sw','Retour à la ligne','Retour à la ligne automatique en cas de dépassement du texte'],
['dbgvars','sw','Variables au débogage','Afficher la valeur des variables à chaque pas du débogueur']]},
{ic:'gear',t:'Compilateur',items:[
['cs','sw','Sensible aux majuscules et minuscules','Y a-t-il une différence entre les minuscules et les majuscules lorsque vous déclarez une variable'],
['defaults','sw','Utiliser les valeurs par défaut','Initialisez vos variables avec les valeurs par défaut : entier par 0, réel par 0.0, caractère par \' \', booléen par faux et chaîne de caractères par " ".'],
['base','sel','L’indice du premier élément d’une chaîne ou d’un tableau',null,[0,1],'']]}];
function buildSettings(){const b=$('#setb');b.textContent='';
SEC.forEach((s,si)=>{if(si){const hr=document.createElement('div');hr.className='hr';b.appendChild(hr)}
const h=document.createElement('div');h.className='sec';h.innerHTML=ic(s.ic)+'<span></span>';h.lastChild.textContent=s.t;b.appendChild(h);
s.items.forEach(([k,ty,lab,desc,opts,suf])=>{const r=document.createElement('label');r.className='srow';
r.innerHTML='<span class="stx"><b></b><small></small></span>'+(ty==='sw'?'<input type="checkbox" class="sw" role="switch">':'<select></select>');
r.querySelector('b').textContent=lab;const sm=r.querySelector('small');
if(ty==='sw'){sm.textContent=desc;const c=r.querySelector('input');c.checked=!!S[k];c.onchange=()=>{S[k]=c.checked;applyS();if(k==='hl')render();if(k==='ac')suggest()}}
else{const sel=r.querySelector('select');opts.forEach(o=>sel.add(new Option(o+suf,o)));sel.value=S[k];sm.textContent=S[k]+suf;
sel.onchange=()=>{S[k]=typeof opts[0]==='number'?Number(sel.value):sel.value;sm.textContent=S[k]+suf;applyS()}}
b.appendChild(r)})})}
function settings(){buildSettings();$('#set').hidden=false}
$('#setBack').onclick=()=>{$('#set').hidden=true};
const AIDE=`Structure :
Algorithme nom
Constante PI = 3.14
Variable
  a, b: entier
  t: tableau[10] de réel
Début
  ...
Fin

Types : entier, réel, chaîne, caractère, booléen
Affectation : x <- 5
Entrée/sortie : lire(x)  ecrire(a, " ", b)  afficher(...)  ecrireln(...)
Opérateurs : + - * / ^ div mod, = <> < > <= >=, et ou non
Fonctions : long, racine, abs, ent, arrondi, puissance, sin, cos, tan, exp, ln, log, aléa, majuscule, minuscule, sous_chaine, pos, valeur, carac, ascii, min, max, pgcd
Indices à partir de 1 pour tableaux et chaînes.

Points d'arrêt : touchez un numéro de ligne (ou F9), puis « Continuer » dans le débogueur.
Table de trace et partage par lien : menu ⋮.

Raccourcis (ordinateur) : Ctrl+Entrée exécuter, Ctrl+Maj+Entrée déboguer, Ctrl+S enregistrer, Ctrl+Z / Ctrl+Y annuler / refaire, Ctrl+F chercher, Tab indenter, Échap fermer.

si (cond) alors ... sinon si (cond) alors ... sinon ... finsi
tantque (cond) faire ... fintantque
pour i de 1 à n [pas p] faire ... finpour
répéter ... jusqu'à cond
selon x
  1, 2: ...
  autre: ...
finselon
sortir (quitte la boucle)

Fonction f(a: entier, var b: réel): entier
Variable ...
Début
  retourner a
FinFonction
Procédure p(a: entier) ... FinProcédure`;
/* import */
const fi=document.createElement('input');fi.type='file';fi.accept='.json,.txt,.algo,text/plain,application/json';fi.hidden=true;document.body.appendChild(fi);
const bi=document.createElement('button');bi.type='button';bi.setAttribute('aria-label','Importer un fichier');bi.innerHTML=ic('imp');bi.onclick=()=>fi.click();$('#bNew').before(bi);
/* exemples supplémentaires */
function addEx(name,stars,code){const d=document.createElement('div');
d.innerHTML=`<button type="button" class="card" aria-expanded="true"><span></span>${ic('chev')}</button><div class="row"><div class="stars">${ic('star',28).repeat(stars)}<span class="off">${ic('star',28).repeat(5-stars)}</span></div><button type="button" data-a="c" aria-label="Copier dans l’éditeur">${ic('copy',32)}</button><button type="button" data-a="r" aria-label="Exécuter">${ic('play',38)}</button></div><div class="code"><div class="g"></div><div>${hl(code)}</div></div>`;
d.querySelector('.card span').textContent=name;d.querySelector('.g').textContent=Array.from({length:code.split('\n').length},(_,i)=>i+1).join('\n');
d.querySelector('.card').onclick=e=>{const c=d.querySelector('.code');c.hidden=!c.hidden;e.currentTarget.setAttribute('aria-expanded',String(!c.hidden))};
d.querySelector('[data-a=c]').onclick=()=>{cur=null;setCode(code+'\n',true);dirty=true;updSave();$('#ex').hidden=true;toast('Copié dans l’éditeur')};
d.querySelector('[data-a=r]').onclick=()=>run(code);$('#exb').appendChild(d)}
addEx('alphabet',2,"Algorithme alphabet\nVariable\n  c: caractère\nDébut\n  c <- 'a'\n  tantque(c <= 'z') faire\n    ecrireln(c)\n    c <- c + 1\n  fintantque\nFin");
addEx('chaîne minuscule vers majuscule',3,'Algorithme ch_minuscule_vers_majuscule\nVariable\n  ch: chaîne\n  i, ascii: entier\nDébut\n  ecrire("Entrez une chaîne de caractères: ")\n  lire(ch)\n  pour i de 1 à long(ch) faire\n    ascii <- ch[i]\n    si(ascii >= \'a\' et ascii <= \'z\') alors\n      ch[i] <- ascii - 32\n    finsi\n  finpour\n  ecrire(ch)\nFin');
addEx('fonction et procédure',3,'Fonction factoriel(n: entier): entier\nVariable\n  r, i: entier\nDébut\n  r <- 1\n  pour i de 2 à n faire\n    r <- r * i\n  finpour\n  retourner r\nFinFonction\n\nProcédure echanger(var a: entier, var b: entier)\nVariable\n  t: entier\nDébut\n  t <- a\n  a <- b\n  b <- t\nFinProcédure\n\nAlgorithme demo\nVariable\n  x, y: entier\nDébut\n  x <- 3\n  y <- 5\n  echanger(x, y)\n  ecrireln("x = ", x, ", y = ", y)\n  ecrire("5! = ", factoriel(5))\nFin');

/* ---------- Trouver / remplacer ---------- */
function mkRe(t,cs,rx){try{return new RegExp(rx?t:t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'+(cs?'':'i'))}catch{toast('Expression régulière invalide');return null}}
async function findText(){const r=await dlg('Trouver du texte',[{ph:'Trouver'},{check:1,label:'Sensible aux majuscules et minuscules'},{check:1,label:'Regex'}],['Annuler','Trouver']);
if(r.b!==1||!r.v[0])return;const re=mkRe(r.v[0],r.v[1],r.v[2]);if(!re)return;
re.lastIndex=ta.selectionEnd;let m=re.exec(ta.value);if(!m){re.lastIndex=0;m=re.exec(ta.value)}
if(!m||!m[0])return toast('Introuvable');ta.focus();ta.setSelectionRange(m.index,m.index+m[0].length);caretVisible()}
async function replaceText(){const r=await dlg('Trouver et remplacer',[{ph:'Trouver'},{ph:'Remplacer'},{check:1,label:'Sensible aux majuscules et minuscules'},{check:1,label:'Regex'}],['Annuler','Remplacer']);
if(r.b!==1||!r.v[0])return;const re=mkRe(r.v[0],r.v[2],r.v[3]);if(!re)return;
const n=(ta.value.match(re)||[]).length;if(!n)return toast('Introuvable');
setCode(ta.value.replace(re,r.v[3]?r.v[1]:()=>r.v[1]));toast(n+' remplacement(s)')}
ITEMS.find(x=>x[0]==='Trouver du texte')[1]=findText;
ITEMS.find(x=>x[0]==='Trouver et remplacer')[1]=replaceText;

/* ---------- Raccourcis clavier (ordinateur) ---------- */
document.addEventListener('keydown',e=>{
const m=e.ctrlKey||e.metaKey,k=e.key.toLowerCase(),inDlg=!$('#dlgw').hidden;
if(e.key==='Escape'){
if(inDlg&&dlgCancel)dlgCancel();
else if(!$('#trace').hidden)$('#tBack').click();
else if(!$('#dbgv').hidden)$('#dBack').click();
else if(!$('#con').hidden)$('#cClose').click();
else if(!$('#set').hidden)$('#setBack').click();
else if(!$('#ex').hidden)$('#exBack').click();
else closeDrawer();
return}
if(inDlg)return;
const inEd=document.activeElement===ta||document.activeElement===document.body;
if(m&&e.key==='Enter'){e.preventDefault();(e.shiftKey?debugRun:run)(ta.value)}
else if(m&&k==='s'){e.preventDefault();save()}
else if(m&&k==='z'&&inEd){e.preventDefault();e.shiftKey?redo():undo()}
else if(m&&k==='y'&&inEd){e.preventDefault();redo()}
else if(m&&k==='f'){e.preventDefault();ITEMS.find(x=>x[0]==='Trouver du texte')[1]()}
else if(e.key==='F9'){e.preventDefault();toggleBP(ta.value.slice(0,ta.selectionStart).split('\n').length)}
else if(e.key==='Tab'&&document.activeElement===ta&&!e.shiftKey){e.preventDefault();ins('  ')}});

/* ---------- Ligne en erreur ---------- */
function markErr(n){const e=$('#eline');e.hidden=false;e.style.top=(n-1)*LH+'px';e.style.height=LH+'px';$('#ed').scrollTop=Math.max(0,(n-3)*LH)}
function clearErr(){$('#eline').hidden=true}

/* ---------- Sauvegarde : export / import de tous les algorithmes ---------- */
function download(name,text){
  const blob=new Blob([text],{type:'application/json'}),file=new File([blob],name,{type:'application/json'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[file]}))
    return navigator.share({files:[file],title:name}).catch(()=>{});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{a.remove();URL.revokeObjectURL(a.href)},1000)}
function exportAll(){if(dirty)save();
  download('algo-sauvegarde-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({app:'algo',version:1,algos},null,1));
  toast(algos.length+' algorithme(s) exporté(s)')}
fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;const t=await f.text();let d=null;try{d=JSON.parse(t)}catch{/* ignoré */}
  if(d&&Array.isArray(d.algos)){let n=0;
    for(const x of d.algos){if(!x||typeof x.code!=='string')continue;if(algos.some(y=>y.code===x.code&&y.name===x.name))continue;
      algos.push({id:'a'+Date.now()+'_'+n++,name:String(x.name||nameOf(x.code)),code:x.code})}
    persist();drawList();toast(n+' algorithme(s) importé(s)')}
  else{cur=null;setCode(t,true);save();closeDrawer()}};
ITEMS.push(['Exporter les algorithmes',exportAll],['Importer une sauvegarde',()=>fi.click()]);

/* ---------- Hors-ligne (service worker) ---------- */
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* ---------- Points d'arrêt ---------- */
function toggleBP(ln){if(!(ln>=1))return;if(BP.has(ln))BP.delete(ln);else BP.add(ln);render();if(!$('#dbgv').hidden)dGut(dCur)}
function lineAt(el,e,lh){return Math.floor((e.clientY-el.getBoundingClientRect().top)/lh)+1}
$('#gut').addEventListener('click',e=>{const n=lineAt($('#gut'),e,LH);if(n<=ta.value.split('\n').length)toggleBP(n)});
$('#dgut').addEventListener('click',e=>{const n=lineAt($('#dgut'),e,DLH);if(n<=DCODE.split('\n').length)toggleBP(n)});

/* ---------- Table de trace ---------- */
let TR={cols:[],rows:[],cut:false},trFirst=true,trView=[];
const fmtV=v=>Array.isArray(v)?'['+v.slice(ALG.base()).map(fmtV).join(', ')+']':ALG.F(v);
let trPrev=0;
function traceRec(ln,snap){if(TR.rows.length>=1000){TR.cut=true;return}
const s=snap(),keys=Object.keys(s);for(const k of keys)if(!TR.cols.includes(k))TR.cols.push(k);
const v=Object.fromEntries(keys.map(k=>[k,fmtV(s[k])]));
if(trFirst){TR.rows.push({ln:'Initial',v});trFirst=false}else TR.rows.push({ln:trPrev,v});
trPrev=ln}
function renderTrace(){const only=$('#tChg').checked;let rows=TR.rows;
if(only){let prev=null;rows=rows.filter(r=>{const k=TR.cols.map(c=>r.v[c]??'').join('\u0001'),keep=prev===null||k!==prev;prev=k;return keep})}
trView=rows;const box=$('#tbox');box.textContent='';
if(!rows.length){box.innerHTML='<p class="note">Aucune donnée : lancez le débogueur ou « Table de trace » dans le menu ⋮.</p>';return}
const t=document.createElement('table'),hd=t.createTHead().insertRow();
for(const c of ['Ligne',...TR.cols]){const th=document.createElement('th');th.scope='col';th.textContent=c;hd.appendChild(th)}
const tb=t.createTBody();let prev=null;
for(const r of rows){const tr=tb.insertRow(),td=tr.insertCell();td.className='ln';td.textContent=r.ln;
for(const c of TR.cols){const x=tr.insertCell(),val=r.v[c]??'';x.textContent=val;if(prev&&prev[c]!==val)x.className='chg'}prev=r.v}
box.appendChild(t);
if(TR.cut){const p=document.createElement('p');p.className='note';p.textContent='Tableau limité aux 1000 premières étapes.';box.appendChild(p)}}
function openTrace(){renderTrace();$('#trace').hidden=false}
$('#tChg').onchange=renderTrace;
$('#tBack').onclick=()=>{$('#trace').hidden=true};
$('#dTrace').onclick=openTrace;
$('#tCopy').onclick=()=>copyTxt([['Ligne',...TR.cols].join('\t'),...trView.map(r=>[r.ln,...TR.cols.map(c=>r.v[c]??'')].join('\t'))].join('\n'));
const traceRun=()=>debugRun(ta.value,'trace');

/* ---------- Partage par lien ---------- */
const b64u={enc:u=>{let s='';for(const b of u)s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
dec:s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))};
async function packCode(code){const raw=new TextEncoder().encode(code);
if(typeof CompressionStream==='function'){try{const z=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());if(z.length<raw.length)return 'z.'+b64u.enc(z)}catch{/* repli sans compression */}}
return 'u.'+b64u.enc(raw)}
async function unpackCode(p){const d=b64u.dec(p.slice(2));
if(p.startsWith('u.'))return new TextDecoder().decode(d);
if(p.startsWith('z.'))return new TextDecoder().decode(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
throw Error('format inconnu')}
async function shareLink(){const url=location.href.split('#')[0]+'#algo='+await packCode(ta.value);
if(matchMedia('(pointer:coarse)').matches&&navigator.share){try{await navigator.share({title:'Algo',url})}catch(e){if(e.name!=='AbortError')copyTxt(url)}}
else{await copyTxt(url);toast('Lien copié ('+url.length+' caractères)')}}
async function openShared(){const m=location.hash.match(/^#algo=(.+)$/);if(!m)return;
try{history.replaceState(null,'',location.href.split('#')[0])}catch{/* ignoré */}
let code;try{code=await unpackCode(m[1]);if(code.length>200000)throw Error('trop long')}catch{toast('Lien invalide');return}
const lines=code.split('\n'),r=await dlg('Algorithme reçu',[],['Ignorer','Ouvrir'],lines.slice(0,8).join('\n')+(lines.length>8?'\n…':''));
if(r.b!==1)return;if(dirty)save();cur=null;setCode(code,true);save();toast('Algorithme ouvert')}
addEventListener('hashchange',openShared);
{const at=ITEMS.findIndex(x=>x[0]==='Partagez le code');ITEMS.splice(at+1,0,['Partager par lien',shareLink],['Table de trace',traceRun])}
openShared();
