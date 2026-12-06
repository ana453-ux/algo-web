const A=require('../js/interpreter.js');
async function t(name,src,inputs=[],opts={}){let o='';const io={W:(...a)=>{o+=a.map(A.F).join('')},WL:(...a)=>{o+=a.map(A.F).join('')+'\n'},R:async()=>{const v=inputs.shift();o+=v+'\n';return v},D:async()=>{},Y:async()=>{}};
try{await A.exec(A.compile(src,false,opts),io,opts)}catch(e){o+='ERR '+e.message}console.log('['+name+']',JSON.stringify(o))}
(async()=>{
await t('carre','Algorithme carré\n\nVariable\n  a: Réel\n  carré: Réel\nDébut\n  Afficher("Entrez un nombre: ")\n  lire(a)\n  carré <- (a^2)\n  afficher("Le carré est: ", carré)\nFin\n',['2']);
await t('pal','Algorithme palindrome\nVariable\n  s: chaîne\n  i, j: entier\nDébut\n  lire(s)\n  i <- 1\n  j <- long(s)\n  tantque(i<j et s[i] = s[j]) faire\n    i <- i + 1\n    j <- j - 1\n  fintantque\n  si (i >= j) alors\n    ecrire(\'OUI\')\n  sinon\n    ecrire(\'NON\')\n  finsi\nFin',['kayak']);
await t('alpha','Algorithme alphabet\nVariable\n  c: caractère\nDébut\n  c <- \'a\'\n  tantque(c <= \'z\') faire\n    ecrireln(c)\n    c <- c + 1\n  fintantque\nFin');
await t('maj','Algorithme m\nVariable\n  ch: chaîne\n  i, ascii: entier\nDébut\n  lire(ch)\n  pour i de 1 à long(ch) faire\n    ascii <- ch[i]\n    si(ascii >= \'a\' et ascii <= \'z\') alors\n      ch[i] <- ascii - 32\n    finsi\n  finpour\n  ecrire(ch)\nFin',['bonjour']);
await t('fn','Fonction fact(n: entier): entier\nVariable\n  r, i: entier\nDébut\n  r <- 1\n  pour i de 2 à n faire\n    r <- r * i\n  finpour\n  retourner r\nFinFonction\nProcédure echange(var a: entier, var b: entier)\nVariable\n  t: entier\nDébut\n  t <- a\n  a <- b\n  b <- t\nFinProcédure\nAlgorithme x\nVariable\n  x, y: entier\n  tab: tableau[5] de entier\n  k: entier\nDébut\n  x <- 3\n  y <- 7\n  echange(x, y)\n  ecrire(x, " ", y, " ", fact(5), " ", 7 div 2, " ", 7/2, " ", 7 mod 3, "\\n")\n  pour k de 1 à 5 faire\n    tab[k] <- k*k\n  finpour\n  ecrire(tab[3])\nFin');
await t('selon','Algorithme j\nVariable\n  jour: entier\nDébut\n  lire(jour)\n  selon jour\n    1: ecrire(\'Lundi\')\n    2,3: ecrire(\'Mardi ou mercredi\')\n    autre: ecrire(\'Commande inconnue\')\n  finselon\n  repeter\n    jour <- jour + 1\n  jusqu\'à jour > 5\n  si jour = 6 alors ecrire(" six") sinon si jour = 7 alors ecrire("sept") sinon ecrire("autre") finsi\nFin',['3']);
await t('err','Algorithme e\nVariable\n  a: entier\nDébut\n  b <- 3\nFin');
await t('conc','Algorithme c\nVariable\n  s1, s2, s: chaîne\nDébut\n  s1<-"ab"\n s2<-"cd"\n  s<-s1+s2\n  ecrire(s, 1+2.5, racine(16))\nFin');
await t('ligne','Algorithme e\nVariable\n  a: entier\n  t: tableau[3] de entier\nDébut\n  a <- 1\n  t[7] <- a\nFin');
await t('div0','Algorithme e\nVariable\n  a: entier\nDébut\n  a <- 0\n  ecrire(5 div a)\nFin');
await t('casse','Algorithme c\nVariable\n  Total, i: entier\nDébut\n  total <- 0\n  POUR I DE 1 A 4 FAIRE\n    TOTAL <- total + I\n  FINPOUR\n  ECRIRE(Total)\nFin');
await t('bool','Algorithme b\nVariable\n  ok: booléen\nDébut\n  lire(ok)\n  si ok alors ecrire("oui") sinon ecrire("non") finsi\nFin',['vrai']);
await t('finsi seul','Algorithme f\nDébut\n  ecrire(1)\n  finsi\nFin');
await t('recursion','Fonction f(n: entier): entier\nDébut\n  retourner f(n+1)\nFinFonction\nAlgorithme r\nDébut\n  ecrire(f(1))\nFin');
await t('base0','Algorithme b\nVariable\n  t: tableau[3] de entier\n  s: chaîne\n  i: entier\nDébut\n  s <- "abc"\n  pour i de 0 à 2 faire\n    t[i] <- i*10\n  finpour\n  ecrire(t[2], " ", s[0], " ", taille(t), " ", pos("c", s))\n  ecrire(t[3])\nFin',[],{base:0});
await t('sensible casse','Algorithme c\nVariable\n  Total: entier\nDébut\n  total <- 1\nFin',[],{cs:true});
await t('sans defaut','Algorithme d\nVariable\n  a: entier\nDébut\n  ecrire(a)\nFin',[],{defaults:false});
await t('avec defaut','Algorithme d\nVariable\n  a: entier\n  c: caractère\nDébut\n  ecrire(a, "[", c, "]")\nFin');
await t('symboles','Algorithme s\nVariable\n  a, b: entier\nDébut\n  a <- 3\n  b <- 7 % 4\n  si a > 1 & b < 5 alors ecrire("et") finsi\n  si a = 0 || b = 3 alors ecrire(" ou") finsi\n  si !(a = 9) alors ecrire(" non") finsi\n  si a != 3 alors ecrire("ERR") finsi\n  // { } . | & ! restent permis dans les commentaires\n  ecrire(" {ok}.")\nFin');
})()
