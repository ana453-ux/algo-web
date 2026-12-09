# Algo — version web

Reproduction web de l'application Android **Algo** (éditeur et interpréteur de pseudo-code français), pensée pour fonctionner sur **iPhone** et tout navigateur moderne. Aucune dépendance, aucun serveur : trois types de fichiers (HTML, CSS, JavaScript) et tout s'exécute dans le navigateur.

## Démarrage rapide

- **En local** : ouvrez `index.html` dans un navigateur.
- **Sur iPhone** : hébergez (le mode hors-ligne exige `https`, ce que fournit GitHub Pages) le dossier (GitHub Pages, Netlify, n'importe quel serveur statique), ouvrez l'adresse dans Safari, puis **Partager → Sur l'écran d'accueil**. L'application s'ouvre alors en plein écran.
- **Tests de l'interpréteur** : `node tests/interpreter.test.js`

## Fonctionnalités

- Éditeur avec numéros de ligne, coloration syntaxique, indentation automatique, annuler/refaire et barre de touches (`⇥ ← → <- < > − = +`).
- Tiroir d'algorithmes enregistrés dans le navigateur (`localStorage`) : recherche, nouveau, import d'un fichier texte, renommer, supprimer.
- Menu ⋮ : défaire, refaire, copie, coller, effacer, trouver, remplacer, partager, exemples, aide, paramètres, envoyer à un ami.
- **Console** fidèle à l'original : saisie en vert sur la ligne, réels affichés `4.0`, bouton stop, bouton relancer, séparateur et `[Fin de programme]`.
- **Débogueur** (icône insecte ou `Ctrl/Cmd + Maj + Entrée`) : écran « Debugger » comme dans l'original. Le code s'affiche en police monospace avec la ligne en cours surlignée en bleu, une barre de progression tourne pendant l'exécution, et la console affiche `>> Ligne N` à chaque arrêt. Trois boutons : instruction suivante, continuer jusqu'à la fin, arrêter ; l'icône de relance du bandeau s'active en fin d'exécution. Le réglage *Variables au débogage* (Paramètres → Console) affiche en plus la valeur des variables à chaque pas.
- **Points d'arrêt** : touchez un numéro de ligne (éditeur ou débogueur) ou `F9` ; le numéro devient un pastille rouge. Dans le débogueur, *Continuer* s'arrête à chaque point d'arrêt.
- **Table de trace** (menu ⋮ ou bouton du débogueur) : exécute l'algorithme et affiche un tableau « ligne × variables » avec les valeurs après chaque instruction. Les cellules modifiées sont mises en évidence, un filtre ne garde que les lignes qui changent une variable, et le bouton de copie produit un tableau collable dans un tableur (1000 étapes maximum).
- **Partage par lien** (menu ⋮) : le code est compressé dans l'adresse (`#algo=…`). Aucun serveur n'est utilisé. À l'ouverture d'un lien, l'application demande confirmation et conserve votre code actuel s'il n'était pas enregistré.
- **Paramètres** (menu ⋮), organisés comme dans l'original :
  - *Éditeur* : autocomplétion des mots-clés, indentation automatique, paires automatiques `()` `[]` `""` `''`, coloration, fermeture automatique (`début`→`Fin`, `si`→`finsi`, `tantque`→`fintantque`, `pour`→`finpour`, `selon`→`finselon`), liste des symboles sous l'éditeur, taille de police, thème.
  - *Console* : taille de police, retour à la ligne automatique.
  - *Compilateur* : sensibilité à la casse (désactivée par défaut), valeurs par défaut des variables (entier 0, réel 0.0, caractère espace, booléen faux, chaîne vide ; si désactivé, lire une variable non initialisée provoque une erreur), indice du premier élément d'une chaîne ou d'un tableau (0 ou 1).
- **Trouver / remplacer** avec options « Sensible aux majuscules et minuscules » et « Regex » (le remplacement s'applique à toutes les occurrences, `$1` accepté en mode Regex).
- Aucune statistique d'utilisation ni rapport d'erreur n'est envoyé : l'application ne contacte aucun serveur.
- **Ligne en erreur** : la ligne fautive est surlignée en rouge dans l'éditeur (erreurs de syntaxe, variable non déclarée, division par zéro, indice hors limites…) et disparaît dès que vous modifiez le code.
- **Sauvegarde** : menu ⋮ → *Exporter les algorithmes* (fichier `.json`, partage sur téléphone, téléchargement sur ordinateur) et *Importer une sauvegarde* (les doublons sont ignorés). L'import accepte aussi un simple fichier texte.
- **Hors-ligne** : manifeste, icônes et service worker. Après la première visite, l'application s'ouvre sans réseau et se met à jour en arrière-plan.
- 10 exemples intégrés.

## Affichage et raccourcis

- **Téléphone** : plein écran, zones sûres de l'iPhone respectées, mise en page ajustée à l'ouverture du clavier, barre de touches en bas.
- **Ordinateur** (écran de 520 px et plus) : même affichage que sur téléphone, dans une colonne de 480 px centrée (modifiable via `max-width` dans `css/style.css`). La liste des symboles reste affichée ; désactivez-la dans Paramètres si vous préférez.
- **Polices embarquées** (Roboto et Roboto Mono, dossier `fonts/`) et icônes en SVG : le texte, les icônes et la mise en page ne dépendent plus du système (Android, iOS, Windows, macOS, Linux).

| Raccourci | Action |
|---|---|
| `Ctrl/Cmd + Entrée` | Exécuter |
| `Ctrl/Cmd + Maj + Entrée` | Déboguer (pas à pas) |
| `Ctrl/Cmd + S` | Enregistrer |
| `Ctrl/Cmd + Z` / `Ctrl/Cmd + Y` | Annuler / Refaire |
| `Ctrl/Cmd + F` | Trouver du texte |
| `Tab` | Indenter de deux espaces |
| `Échap` | Fermer la console, les exemples ou le tiroir |

## Syntaxe prise en charge

```text
Algorithme nom
Constante PI = 3.14159
Variable
  a, b: entier
  x: réel
  s: chaîne
  c: caractère
  ok: booléen
  t: tableau[10] de entier
Début
  ...
Fin
```

| Élément | Syntaxe |
|---|---|
| Affectation | `x <- 5` |
| Entrée | `lire(a)`, `lire(a, b)` |
| Sortie | `ecrire(a, " ", b)`, `afficher(...)` (sans saut de ligne), `ecrireln(...)`, `afficherln(...)` |
| Condition | `si (c) alors … sinon si (c) alors … sinon … finsi` |
| Boucles | `tantque (c) faire … fintantque`, `pour i de 1 à n [pas p] faire … finpour`, `répéter … jusqu'à c`, `sortir` |
| Choix multiple | `selon x` / `1, 2: …` / `autre: …` / `finselon` |
| Opérateurs | `+ - * / ^ div mod %`, `= <> != < > <= >=`, `et ou non` (ou `& && \| \|\| !`) |
| Tableaux, chaînes | `t[i]`, `m[i][j]` ou `m[i, j]`, `s[i]` (indices à partir de 1) |
| Fonctions | `Fonction f(a: entier, var b: réel): entier … retourner v … FinFonction` |
| Procédures | `Procédure p(a: entier) … FinProcédure` (paramètres `var` passés par référence) |
| Commentaires | `// ligne` et `/* bloc */` |

Fonctions intégrées : `long`, `taille`, `racine`, `abs`, `ent`, `arrondi`, `plafond`, `tronc`, `puissance`, `sin`, `cos`, `tan`, `exp`, `ln`, `log`, `alea`, `aleatoire`, `majuscule`, `minuscule`, `sous_chaine`, `pos`, `concat`, `chaine`, `valeur`, `carac`, `ascii`, `min`, `max`, `pgcd`, `ppcm`, `estvide`.

Particularités reprises de l'original : un caractère se comporte comme son code dans les calculs et comparaisons (`c <- c + 1`, `ch[i] <- ascii - 32`), un réel s'affiche avec sa décimale (`4.0`), et ni les mots-clés (ni leurs accents) ni les noms de variables et de fonctions ne tiennent compte de la casse (`Total` et `total` désignent la même variable).

## Structure du projet

```text
index.html                 Structure de la page (éditeur, tiroir, menu, exemples, console)
manifest.json              Manifeste d'application installable
sw.js                      Service worker (cache hors-ligne)
icons/                     Icônes de l'application (192, 512, apple-touch-icon)
fonts/                     Roboto et Roboto Mono (woff2, licence SIL OFL)
css/style.css              Styles et thèmes clair/sombre (variables CSS)
js/interpreter.js          Interpréteur : lexer → parser (AST) → générateur JS → exécution
js/app.js                  Interface : éditeur, coloration, stockage, console, débogage, paramètres
tests/interpreter.test.js  Tests de l'interpréteur sous Node.js
```

### Fonctionnement de l'interpréteur

1. `lex` découpe le texte en jetons (mots, nombres, chaînes, opérateurs).
2. `parse` construit l'arbre syntaxique, avec des messages d'erreur indiquant la ligne.
3. `gen` vérifie les variables et les fonctions, puis produit du JavaScript asynchrone (`await` pour `lire` et les appels).
4. `exec` lance ce code avec le runtime : opérations typées, conversion à l'affectation, tableaux, fonctions intégrées.

Les boucles redonnent régulièrement la main au navigateur, ce qui permet d'arrêter un programme infini avec le bouton stop.

## Accessibilité et qualité

- HTML5 valide (contrôlé avec html-validate), boutons typés, libellés `aria-label` sur toutes les icônes, boîtes de dialogue modales, console annoncée aux lecteurs d'écran, tiroir inaccessible au clavier tant qu'il est fermé, `prefers-reduced-motion` respecté.
- JavaScript contrôlé avec ESLint (règles recommandées) : aucune erreur.
- Tests de l'interpréteur : `node tests/interpreter.test.js`.

## Limites connues

- Pas de type enregistrement (`structure`) ni de fichiers.
- Sur iPhone, Safari zoome sur un champ de saisie dont la police est inférieure à 16 px : gardez 16 px ou plus pour l'éditeur.
- Pas de `div` avec des réels non entiers, ni de plages dans `selon` (`1..5`).
- Le mode pas à pas est une interprétation (ligne courante + variables), pas une copie de l'original.
- Les algorithmes sont stockés dans le navigateur de l'appareil : pensez à utiliser *Exporter les algorithmes* de temps en temps.
- Après une mise à jour du code, changez le nom du cache dans `sw.js` (`algo-v2` → `algo-v3`) pour forcer le rafraîchissement hors-ligne.

## Licence

Projet libre d'usage personnel et pédagogique.
