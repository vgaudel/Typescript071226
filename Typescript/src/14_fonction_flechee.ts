// ============================================================
// FONCTIONS FLÉCHÉES en TypeScript
// ============================================================
// Les fonctions fléchées (arrow functions) sont une syntaxe
// compacte introduite en ES6. En TypeScript, on y ajoute
// le typage des paramètres et du retour.
// Rappel syntaxe : (params) => expression  OU  (params) => { bloc }


// ============================================================
// CAS 1 : Syntaxe de base
// ============================================================
// Forme longue avec bloc et "return" explicite


// ============================================================
// CAS 2 : Un seul paramètre => parenthèses optionnelles
// ============================================================


//14


// ============================================================
// CAS 3 : Sans paramètre 
// ============================================================


// ============================================================
// CAS 4 : Retour d'un objet littéral
// ============================================================
// ATTENTION : sans parenthèses, les accolades seraient interprétées
// comme un bloc de code, pas comme un objet. Il faut donc englober
// l'objet dans des parenthèses.


//{return {nom,age}};


// ============================================================
// CAS 5 : Fonctions fléchées dans les tableaux (map, filter, reduce)
// ============================================================
// C'est l'usage le plus fréquent des fonctions fléchées.


// map : transforme chaque élément en son triple


// console.log(notesSur60);


// filter : garde uniquement les éléments qui passent le test
// On ne veut garder que les notes supérieures à 10


// reduce : accumule les éléments en une valeur unique
// Calculer la moyenne des notes


// [12, 17, 14]
// "10.83"


// ============================================================
// CAS 7 : Typer une variable de type fonction fléchée
// ============================================================
// On peut annoter explicitement le type d'une variable qui
// contiendra une fonction fléchée.


// 2.5
