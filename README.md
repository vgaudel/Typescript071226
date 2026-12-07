# Formation Angular — journée TypeScript

Ce dossier rassemble les supports de la partie **TypeScript** d'une formation Angular de cinq jours. Cette journée pose les bases du langage et de son environnement avant de les mettre en pratique dans un exercice guidé.

## Objectifs de la journée

À la fin de cette journée, les participants sauront :

- expliquer le rôle de Node.js, npm, npx, du compilateur TypeScript (`tsc`) et de VS Code ;
- créer un projet TypeScript et comprendre les principaux fichiers de configuration ;
- déclarer et utiliser les types courants, compiler le code en JavaScript et l'exécuter ;
- travailler en mode watch et automatiser les commandes avec des scripts npm ;
- structurer des données et écrire des fonctions typées en réutilisant les notions étudiées.

## Déroulement et contenu

### 1. Installer et comprendre l'environnement

Le support présente TypeScript comme du JavaScript enrichi de types, ainsi que la chaîne de travail : le compilateur vérifie le code et génère du JavaScript, puis Node.js l'exécute. Il guide l'installation de VS Code, Node.js/npm et TypeScript, en distinguant l'installation globale de l'installation locale au projet.

### 2. Créer et configurer un projet

Les étapes abordées comprennent l'initialisation avec npm, la gestion des dépendances et la création de `tsconfig.json`. Les participants configurent notamment les dossiers de sources et de sortie (`src` et `dist`), le périmètre de compilation et les vérifications strictes.

### 3. Écrire, compiler et exécuter

À partir d'exemples simples, le support montre comment typer des variables et des fonctions, exporter et importer du code, compiler avec `tsc` puis exécuter le JavaScript obtenu. Il explique aussi comment lire les erreurs de compilation et pourquoi une compilation réussie ne signifie pas que le programme a été exécuté.

### 4. Adopter un flux de travail efficace

La journée aborde les modes watch de TypeScript et de Node.js, leur utilisation dans deux terminaux, ainsi que les scripts npm (`build`, `watch`, `start`, `dev`). Des exemples tirés des fichiers de formation illustrent les types, les enums, les objets, les imports et le dépannage courant.

### 5. Mettre les notions en pratique : TP jeux vidéo

Le TP propose de construire, dans un seul fichier TypeScript, une petite bibliothèque de jeux vidéo. Les participants modélisent les genres avec un `enum`, les jeux avec une `interface`, puis associent les informations de stock au moyen d'un alias de type et d'une intersection.

L'exercice fait ensuite travailler les tableaux et les tuples, les fonctions typées et les méthodes de collection (`filter`, `reduce`, `find`, `sort` et `forEach`). Il mobilise également les unions et les gardes de type, le traitement prudent de données `unknown`, ainsi que le type `never` pour vérifier l'exhaustivité d'un `switch`. Un bonus porte sur les paramètres par défaut et les paramètres rest.

## Supports

- [Guide de démarrage et aide-mémoire TypeScript](Typescript/Support_TS.md) — installation, création de projet, configuration, compilation, exécution, watch, scripts npm, exemples et dépannage.
- [TP — Gestion d'une bibliothèque de jeux vidéo](Typescript/TP_jeux.md) — exercice de synthèse avec les consignes et les notions à mettre en œuvre.
- `Typescript/src/` — exemples TypeScript associés aux notions du support.
