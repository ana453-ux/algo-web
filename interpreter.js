/* Algo — interpréteur de pseudo-code français : lexer, parser, générateur JS, exécution */
var ALG=(()=>{
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const isR=x=>x instanceof Number,U=x=>isR(x)?+x:x;
const N=x=>typeof x==='string'?(x.length===1?x.charCodeAt(0):NaN):+x;
const F=v=>v===undefined?'?':isR(v)?(Number.isInteger(+v)&&Math.abs(+v)<1e15?(+v).toFixed(1):String(parseFloat((+v).toPrecision(15)))):typeof v==='boolean'?(v?'vrai':'faux'):String(v);
let BASE=1;
const er=(m,l)=>{throw Error((l?`Ligne ${l} : `:'')+m)};
const bx=(a,b,r)=>isR(a)||isR(b)?new Number(r):r;
const CMP=(a,b)=>{if(typeof a==='string'&&typeof b==='string')return a<b?-1:a>b?1:0;const x=N(a),y=N(b);return x<y?-1:x>y?1:0};
const EQ=(a,b)=>typeof a==='string'&&typeof b==='string'?a===b:N(a)===N(b);
const nz=d=>{if(N(d)===0)er('division par zéro');return N(d)};
function CO(v,t){switch(t){
case'i':{let r=typeof v==='string'?(v.trim()!==''&&!isNaN(Number(v))?Number(v):v.length===1?v.charCodeAt(0):NaN):+v;if(isNaN(r))er('valeur invalide pour un entier');return Math.trunc(r)}
case'r':{let r=typeof v==='string'?(v.trim()!==''&&!isNaN(Number(v.replace(',','.')))?Number(v.replace(',','.')):v.length===1?v.charCodeAt(0):NaN):+v;if(isNaN(r))er('valeur invalide pour un réel');return new Number(r)}
case'c':return typeof v==='string'?v.slice(0,1):typeof v==='boolean'?F(v):String.fromCharCode(+v);
case's':return typeof v==='string'?v:F(v);
case'b':return typeof v==='string'?/^\s*(vrai|true|1)\s*$/i.test(v):v;
default:return v}}
function G(a,...ix){let v=a;for(const i of ix){const k=N(i);if(typeof v==='string'){if(!(k>=BASE&&k<v.length+BASE))er('indice hors limites');v=v[k-BASE]}else{if(!(k>=0&&k<v.length))er('indice hors limites');v=v[k]}if(v===undefined)er('élément non initialisé')}return v}
function SET(c,ix,val,t){val=CO(val,t);if(typeof c==='string'){const k=N(ix[0]);if(!(k>=BASE&&k<c.length+BASE))er('indice hors limites');return c.slice(0,k-BASE)+val+c.slice(k-BASE+1)}
let a=c;for(let j=0;j<ix.length-1;j++)a=a[N(ix[j])];const k=N(ix[ix.length-1]);if(!a||!(k>=0&&k<a.length))er('indice hors limites');a[k]=val;return c}
const MK=(d,f)=>Array.from({length:N(d[0])+(BASE===1?1:0)},()=>d.length>1?MK(d.slice(1),f):f());
const RT={F,U,N,CO,G,SET,MK,EQ,V:(v,n)=>{if(v===undefined)er('variable « '+n+' » non initialisée');return v},
ADD:(a,b)=>{const sa=typeof a==='string',sb=typeof b==='string';if(sa&&sb)return a+b;if((sa&&a.length!==1)||(sb&&b.length!==1))return F(a)+F(b);return bx(a,b,N(a)+N(b))},
SUB:(a,b)=>bx(a,b,N(a)-N(b)),MUL:(a,b)=>bx(a,b,N(a)*N(b)),
DIV:(a,b)=>new Number(N(a)/nz(b)),IDIV:(a,b)=>Math.trunc(N(a)/nz(b)),MOD:(a,b)=>bx(a,b,N(a)%nz(b)),
POW:(a,b)=>{const r=Math.pow(N(a),N(b));return isR(a)||isR(b)||N(b)<0?new Number(r):r},
NEG:a=>isR(a)?new Number(-a):-N(a),
NE:(a,b)=>!EQ(a,b),LT:(a,b)=>CMP(a,b)<0,GT:(a,b)=>CMP(a,b)>0,LE:(a,b)=>CMP(a,b)<=0,GE:(a,b)=>CMP(a,b)>=0};
const R_=x=>new Number(x);
const gcd=(a,b)=>{a=Math.abs(N(a));b=Math.abs(N(b));while(b)[a,b]=[b,a%b];return a};
const B={long:x=>String(x).length,longueur:x=>String(x).length,taille:x=>Array.isArray(x)?x.length-(BASE===1?1:0):String(x).length,
racine:x=>{if(N(x)<0)er('racine d’un nombre négatif');return R_(Math.sqrt(N(x)))},abs:x=>isR(x)?R_(Math.abs(x)):Math.abs(N(x)),
ent:x=>Math.floor(N(x)),partieentiere:x=>Math.floor(N(x)),arrondi:x=>Math.round(N(x)),plafond:x=>Math.ceil(N(x)),tronc:x=>Math.trunc(N(x)),
puissance:(a,b)=>RT.POW(a,b),sin:x=>R_(Math.sin(N(x))),cos:x=>R_(Math.cos(N(x))),tan:x=>R_(Math.tan(N(x))),exp:x=>R_(Math.exp(N(x))),ln:x=>R_(Math.log(N(x))),log:x=>R_(Math.log10(N(x))),
alea:n=>Math.floor(Math.random()*N(n)),aleatoire:(a,b)=>N(a)+Math.floor(Math.random()*(N(b)-N(a)+1)),
majuscule:s=>String(s).toUpperCase(),minuscule:s=>String(s).toLowerCase(),souschaine:(s,d,l)=>String(s).substr(N(d)-BASE,N(l)),
pos:(a,s)=>String(s).indexOf(String(a))+BASE,position:(a,s)=>String(s).indexOf(String(a))+BASE,concat:(a,b)=>F(a)+F(b),chaine:x=>F(x),convch:x=>F(x),
valeur:s=>{const t=String(s).replace(',','.'),v=Number(t);if(isNaN(v))er('conversion impossible');return /^\s*[-+]?\d+\s*$/.test(t)?v:R_(v)},
carac:n=>String.fromCharCode(N(n)),chr:n=>String.fromCharCode(N(n)),ascii:c=>String(c).charCodeAt(0),ord:c=>String(c).charCodeAt(0),
min:(...a)=>a.reduce((x,y)=>RT.LT(y,x)?y:x),max:(...a)=>a.reduce((x,y)=>RT.GT(y,x)?y:x),pgcd:gcd,ppcm:(a,b)=>N(a)/gcd(a,b)*N(b),
estvide:s=>String(s).length===0};
/* ---- lexer ---- */
function lex(src){const T=[],n=src.length;let i=0,ln=1;
const add=(t,v,x)=>T.push({t,v,ln,k:t==='id'?norm(v):v,...x});
while(i<n){const c=src[i],r=src.slice(i);let m;
if(c==='\n'){add('nl','\n');ln++;i++;continue}
if(/\s/.test(c)){i++;continue}
if(c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue}
if(c==='/'&&src[i+1]==='*'){let e=src.indexOf('*/',i+2);if(e<0)e=n;for(const ch of src.slice(i,e))if(ch==='\n')ln++;i=e+2;continue}
if((m=r.match(/^jusqu['’]\s*[àa]/i))){add('id','jusqua');i+=m[0].length;continue}
if(c==='"'||c==="'"){let j=i+1,s='';while(j<n&&src[j]!==c&&src[j]!=='\n'){if(src[j]==='\\'&&(src[j+1]==='n'||src[j+1]==='t')){s+=src[j+1]==='n'?'\n':'\t';j+=2}else s+=src[j++]}
if(src[j]!==c)er('chaîne non terminée',ln);add('str',s);i=j+1;continue}
if((m=r.match(/^\d+(\.\d+)?/))){add('num',Number(m[0]),{real:!!m[1]});i+=m[0].length;continue}
if((m=r.match(/^[A-Za-zÀ-ÿ_][\wÀ-ÿ]*/))){add('id',m[0]);i+=m[0].length;continue}
if((m=r.match(/^(<-|<=|>=|<>|!=|:=|==|←|≤|≥|≠|&&|\|\||[&|!]|[-+*/^%()[\],:<>=;])/))){const M={':=':'<-','←':'<-','==':'=','!=':'<>','≠':'<>','≤':'<=','≥':'>='};const AL={'&&':'et','&':'et','||':'ou','|':'ou','!':'non'};if(AL[m[0]])add('id',AL[m[0]]);else add('op',M[m[0]]||m[0]);i+=m[0].length;continue}
er(`caractère inattendu « ${c} »`,ln)}
add('eof','');const o=[];
for(let j=0;j<T.length;j++){const t=T[j],x=T[j+1];
if(t.t==='id'&&x&&x.t==='id'&&x.ln===t.ln){
if(t.k==='fin'&&['si','tantque','pour','selon','fonction','procedure'].includes(x.k)){o.push({...t,v:t.v+x.v,k:'fin'+x.k});j++;continue}
if(t.k==='tant'&&x.k==='que'){o.push({...t,v:'tantque',k:'tantque'});j++;continue}}
o.push(t)}
return o}
/* ---- parser ---- */
const TYM={entier:'i',reel:'r',decimal:'r',flottant:'r',chaine:'s',texte:'s',caractere:'c',car:'c',booleen:'b',logique:'b'};
function parse(T,OPT){let p=0;
const LC=s=>OPT.cs?s:s.toLowerCase();
const pk=()=>T[p],nx=()=>T[p++];
const err=(m,t=pk())=>er(m,t&&t.ln);
const K=k=>pk().t==='id'&&pk().k===k,O=o=>pk().t==='op'&&pk().v===o;
const acc=k=>K(k)?(p++,true):false,accO=o=>O(o)?(p++,true):false;
const exp=k=>{if(!acc(k))err(`« ${k} » attendu`)},expO=o=>{if(!accO(o))err(`« ${o} » attendu`)};
const nl=()=>{while(pk().t==='nl'||O(';'))p++};
const eos=()=>pk().t==='nl'||pk().t==='eof'||O(';');
function type(){if(acc('tableau')){const d=[];while(accO('[')){d.push(expr());expO(']')}exp('de');return{...type(),dims:d}}
const t=nx();if(t.t!=='id'||!TYM[t.k])err('type inconnu',t);if(t.k==='chaine'&&K('de')){p++;acc('caracteres')}return{t:TYM[t.k]}}
const secEnd=()=>['debut','fonction','procedure','variable','variables','var','constante','constantes'].some(K)||pk().t==='eof';
function decls(){const o=[];nl();while(!secEnd()){const ns=[];do{const t=nx();if(t.t!=='id')err('nom attendu',t);ns.push(LC(t.v))}while(accO(','));expO(':');const ty=type();for(const n of ns)o.push({n,ty});nl()}return o}
function block(term){const b=[];for(;;){nl();if(pk().t==='eof'||term())break;b.push(stmt())}return b}
function caseStart(){let d=0;for(let j=p;T[j].t!=='nl'&&T[j].t!=='eof';j++){const t=T[j];if(t.t==='op'){if(t.v==='('||t.v==='[')d++;else if(t.v===')'||t.v===']')d--;else if(t.v==='<-')return false;else if(t.v===':'&&!d)return true}}return false}
const alist=f=>{const a=[];if(accO('(')){if(!O(')'))do{a.push(f())}while(accO(','));expO(')')}else if(!eos())do{a.push(f())}while(accO(','));return a};
function ifs(){const ln=nx().ln,c=expr();acc('alors');const a=block(()=>K('sinon')||K('finsi'));let b=null;
if(acc('sinon')){if(K('si')&&pk().ln===T[p-1].ln)return{k:'if',c,a,b:[ifs()],ln};b=block(()=>K('finsi'))}
exp('finsi');return{k:'if',c,a,b,ln}}
function stmt(){const t=pk(),ln=t.ln;
if(t.t==='id')switch(t.k){
case'si':return ifs();
case'tantque':{p++;const c=expr();acc('faire');const b=block(()=>K('fintantque'));p++;return{k:'while',c,b,ln}}
case'pour':{p++;const v=primary();exp('de');const a=expr();exp('a');const z=expr();let s=null;if(acc('pas'))s=expr();acc('faire');const b=block(()=>K('finpour'));p++;return{k:'for',v,a,z,s,b,ln}}
case'repeter':{p++;const b=block(()=>K('jusqua'));p++;return{k:'rep',b,c:expr(),ln}}
case'selon':{p++;const e=expr();acc('faire');const cs=[];let def=null;
for(;;){nl();if(acc('finselon'))break;if(pk().t==='eof')err('« finselon » attendu');let vals=null;
if(K('autre')||K('defaut')||K('sinon'))p++;else{vals=[];do{vals.push(expr())}while(accO(','))}
expO(':');const body=block(()=>K('finselon')||K('autre')||K('defaut')||K('sinon')||caseStart());if(vals)cs.push({vals,body});else def=body}
return{k:'sel',e,cs,def,ln}}
case'retourner':case'retourne':case'renvoyer':case'retour':{p++;return{k:'ret',e:eos()?null:expr(),ln}}
case'sortir':p++;return{k:'brk',ln};
case'lire':p++;return{k:'lire',t:alist(primary),ln};
case'ecrire':case'afficher':case'ecrireln':case'afficherln':p++;return{k:'out',a:alist(expr),nlf:t.k.endsWith('ln'),ln}}
if(t.t==='id'&&['finsi','fintantque','finpour','finselon','finfonction','finprocedure','sinon','jusqua','alors','faire','autre'].includes(t.k))err(`« ${t.v} » inattendu : bloc non ouvert ou mal fermé`);
const e=expr();if(accO('<-'))return{k:'asg',t:e,e:expr(),ln};return{k:'call',e,ln}}
const bin=(nxt,ops)=>()=>{let l=nxt();for(;;){const t=pk(),o=t.t==='op'?t.v:t.t==='id'?t.k:null;if(o&&ops[o]){p++;l={k:'bin',o:ops[o],l,r:nxt(),ln:t.ln}}else return l}};
const mul=bin(()=>unary(),{'*':'MUL','/':'DIV',div:'IDIV',mod:'MOD','%':'MOD'});
const add=bin(mul,{'+':'ADD','-':'SUB'});
const cmp=bin(add,{'=':'EQ','<>':'NE','<':'LT','>':'GT','<=':'LE','>=':'GE'});
const not=()=>acc('non')?{k:'not',e:not()}:cmp();
const and=bin(not,{et:'&&'}),or=bin(and,{ou:'||'});
function expr(){return or()}
function unary(){if(accO('-'))return{k:'neg',e:unary()};if(accO('+'))return unary();const b=primary();return accO('^')?{k:'bin',o:'POW',l:b,r:unary()}:b}
function primary(){const t=nx();let e;
if(t.t==='num')e={k:'num',v:t.v,real:t.real};else if(t.t==='str')e={k:'str',v:t.v};
else if(t.t==='op'&&t.v==='('){e=expr();expO(')')}
else if(t.t==='id')e=t.k==='vrai'||t.k==='faux'?{k:'bool',v:t.k==='vrai'}:{k:'id',n:LC(t.v),ln:t.ln};
else err('expression attendue',t);
for(;;){if(O('(')&&e.k==='id'){p++;const a=[];if(!O(')'))do{a.push(expr())}while(accO(','));expO(')');e={k:'fn',n:e.n,a,ln:e.ln}}
else if(O('[')){p++;const i=[expr()];while(accO(','))i.push(expr());expO(']');if(e.k==='idx')e.i.push(...i);else e={k:'idx',b:e,i,ln:t.ln}}else break}
return e}
function func(){const kind=nx().k,nm=nx();if(nm.t!=='id')err('nom attendu',nm);const params=[];
if(accO('(')){while(!O(')')){const ref=K('var')||K('ref')?(p++,true):false,ns=[];do{ns.push(LC(nx().v))}while(accO(','));expO(':');const ty=type();for(const n of ns)params.push({n,ty,ref});if(!accO(',')&&!accO(';')&&!O(')'))err('« ) » attendu')}expO(')')}
let ret=null;if(accO(':')||acc('retourne')||acc('retourner'))ret=type();
nl();let vars=[];if(K('variable')||K('variables')||K('var')){p++;vars=decls()}
nl();exp('debut');const body=block(()=>K('finfonction')||K('finprocedure')||K('fin'));p++;return{kind,n:LC(nm.v),params,ret,vars,body,ln:nm.ln}}
const prog={vars:[],consts:[],funcs:[],main:null};
nl();if(acc('algorithme')&&pk().t==='id')p++;
for(;;){nl();if(pk().t==='eof')break;
if(K('variable')||K('variables')||K('var')){p++;prog.vars.push(...decls())}
else if(K('constante')||K('constantes')){p++;nl();while(!secEnd()){const n=nx();let ty=null;if(accO(':'))ty=type();if(!accO('=')&&!accO('<-'))err('« = » attendu');prog.consts.push({n:LC(n.v),e:expr(),ty,ln:n.ln});nl()}}
else if(K('fonction')||K('procedure'))prog.funcs.push(func());
else if(K('algorithme')){p++;if(pk().t==='id')p++}
else if(K('debut')){prog.mainLn=pk().ln;p++;prog.main=block(()=>K('fin'));exp('fin')}
else err('instruction inattendue en dehors du programme')}
if(!prog.main)er('« Début » ou « Fin » manquant');return prog}
/* ---- générateur ---- */
const DEFJ={i:'0',r:'new Number(0)',s:'""',c:'" "',b:'false'};
function gen(prog,dbg,O){
const dv=t=>O.defaults===false?'undefined':DEFJ[t];const fm=new Map(prog.funcs.map(f=>[norm(f.n),f])),glob=new Map();let loc=null,cf=null;
const look=(n,ln)=>{const v=(loc&&loc.get(n))||glob.get(n);if(!v)er(`variable « ${n} » non déclarée`,ln);return v};
const rd=e=>look(e.n,e.ln).ref?`$${e.n}.g()`:`$${e.n}`;
const isFn=n=>cf&&!(loc&&loc.has(n))&&!glob.has(n)&&norm(n)===norm(cf.n);
const root=t=>{let r=t;while(r.k==='idx')r=r.b;if(r.k!=='id')er('cible d’affectation invalide',t.ln);return r};
const ty=t=>{if(t.k==='id')return isFn(t.n)?cf.ret.t:look(t.n,t.ln).t;const v=look(root(t).n,t.ln);return v.dims||v.t!=='s'?v.t:'c'};
const wr=(n,val,ln)=>look(n,ln).ref?`$${n}.s(${val});`:`$${n}=${val};`;
const tw=(t,val)=>{if(t.k==='id'){if(isFn(t.n))return `RV=CO(${val},'${cf.ret.t}');`;return wr(t.n,`CO(${val},'${look(t.n,t.ln).t}')`,t.ln)}
if(t.k!=='idx')er('cible d’affectation invalide',t.ln);const r=root(t);return wr(r.n,`SET(${rd(r)},[${t.i.map(gx).join(',')}],${val},'${ty(t)}')`,t.ln)};
const refArg=a=>`{g:()=>${gx(a)},s:v=>{${tw(a,'v')}}}`;
const call=e=>{const f=fm.get(norm(e.n));
if(f){if(e.a.length!==f.params.length)er(`« ${e.n} » attend ${f.params.length} argument(s)`,e.ln);return `(await F_${f.n}(${e.a.map((a,i)=>f.params[i].ref?refArg(a):gx(a)).join(',')}))`}
const b=norm(e.n).replace(/[_\s]/g,'');if(!(b in B))er(`fonction « ${e.n} » inconnue`,e.ln);return `B.${b}(${e.a.map(gx).join(',')})`};
const gx=e=>{switch(e.k){
case'num':return e.real?`new Number(${e.v})`:String(e.v);case'str':return JSON.stringify(e.v);case'bool':return String(e.v);
case'id':{if(isFn(e.n))return 'RV';const v=look(e.n,e.ln);return O.defaults===false&&!v.init?`V(${rd(e)},${JSON.stringify(e.n)})`:rd(e)}
case'idx':return `G(${gx(e.b)},${e.i.map(gx).join(',')})`;
case'neg':return `NEG(${gx(e.e)})`;case'not':return `(!${gx(e.e)})`;
case'bin':return /^[|&]/.test(e.o)?`(${gx(e.l)}${e.o}${gx(e.r)})`:`${e.o}(${gx(e.l)},${gx(e.r)})`;
case'fn':return call(e)}};
const snap=()=>`{${[...new Map([...glob,...(loc||[])])].map(([n,v])=>`${JSON.stringify(n)}:${v.ref?`$${n}.g()`:`$${n}`}`)}}`;
const bl=b=>b.map(sg).join('\n');
function sg(s){let c=`L=${s.ln};`+(dbg?`await D(${s.ln},()=>(${snap()}));`:'');const Y='if(++C%20000==0)await Y();';
switch(s.k){
case'asg':return c+tw(s.t,gx(s.e));
case'call':return c+gx(s.e)+';';
case'out':return c+`${s.nlf?'WL':'W'}(${s.a.map(gx).join(',')});`;
case'lire':return c+s.t.map(t=>tw(t,`await R('${ty(t)}')`)).join('');
case'brk':return c+'break;';
case'ret':return c+(s.e?`return ${cf&&cf.ret?`CO(${gx(s.e)},'${cf.ret.t}')`:gx(s.e)};`:'return RV;');
case'if':return c+`if(${gx(s.c)}){${bl(s.a)}}${s.b?`else{${bl(s.b)}}`:''}`;
case'while':return c+`while(${gx(s.c)}){${Y}${bl(s.b)}}`;
case'rep':return c+`do{${Y}${bl(s.b)}}while(!(${gx(s.c)}));`;
case'for':{const R=gx(s.v);return c+`{const e=N(${gx(s.z)}),s=N(${s.s?gx(s.s):1});${tw(s.v,gx(s.a))}while(s>0?N(${R})<=e:N(${R})>=e){${Y}${bl(s.b)}${dbg?`await D(${s.ln},()=>(${snap()}));`:''}${tw(s.v,`ADD(${R},s)`)}}}`}
case'sel':{const p=s.cs.map(k=>`if(${k.vals.map(v=>`EQ(M,${gx(v)})`).join('||')}){${bl(k.body)}}`).join('else ');
return c+`{const M=${gx(s.e)};${p}${s.def?(p?'else':'')+`{${bl(s.def)}}`:''}}`}}}
const vd=(v,t)=>{const init=t.dims?`MK([${t.dims.map(gx).join(',')}],()=>${dv(t.t)})`:dv(t.t);return init};
let out='';const g=[];
for(const k of prog.consts){const t=k.ty?k.ty.t:k.e.k==='num'?(k.e.real?'r':'i'):k.e.k==='str'?'s':k.e.k==='bool'?'b':'i';const x=gx(k.e);glob.set(k.n,{t,init:1});g.push(`$${k.n}=${x}`)}
for(const v of prog.vars){const init=vd(v,v.ty);glob.set(v.n,{t:v.ty.t,dims:v.ty.dims||null,init:v.ty.dims?1:0});g.push(`$${v.n}=${init}`)}
out+=g.length?`let ${g.join(',')};\n`:'';
for(const f of prog.funcs){loc=new Map();cf=f;let pc='';
for(const p of f.params){loc.set(p.n,{t:p.ty.t,dims:p.ty.dims||null,ref:p.ref,init:1});if(!p.ref&&!p.ty.dims)pc+=`$${p.n}=CO($${p.n},'${p.ty.t}');`}
const lv=f.vars.map(v=>{const init=vd(v,v.ty);loc.set(v.n,{t:v.ty.t,dims:v.ty.dims||null,init:v.ty.dims?1:0});return `$${v.n}=${init}`});
out+=`const F_${f.n}=async(${f.params.map(p=>'$'+p.n)})=>{let RV=${f.ret?dv(f.ret.t):'undefined'};${pc}${lv.length?`let ${lv};`:''}\n${bl(f.body)}\nreturn RV;};\n`}
loc=null;cf=null;out+=`try{\n${dbg?`await D(${prog.mainLn},()=>(${snap()}));\n`:''}${bl(prog.main)}\n${dbg?`await D(0,()=>(${snap()}));\n`:''}}catch(e){if(e&&typeof e.message==='string'&&!/^Ligne/.test(e.message))e.message='Ligne '+L+' : '+e.message;throw e}`;return out}
function compile(src,dbg,O={}){return 'const {F,U,N,CO,G,SET,MK,EQ,ADD,SUB,MUL,DIV,IDIV,MOD,POW,NEG,NE,LT,GT,LE,GE,B,V,W,WL,R,D,Y}=RT;let C=0,L=0;\n'+gen(parse(lex(src),O),dbg,O)}
const AF=Object.getPrototypeOf(async function(){}).constructor;
return{compile,F,base:()=>BASE,exec:(code,io,o={})=>{BASE=o.base===0?0:1;return new AF('RT',code)({...RT,B,...io})}}})();
if(typeof module!=='undefined')module.exports=ALG;
