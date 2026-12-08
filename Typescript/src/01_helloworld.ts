// ============================================================
// INTRODUCTION & BASES de TypeScript
// ============================================================
// Objectif : présenter rapidement la syntaxe de base et les
// annotations de type utiles pour démarrer un projet.


// Exécutez ce fichier après compilation pour voir les exemples.
console.log("Hello Orléans depuis typeScript !");

// --------------------
// Variables et types
// --------------------
// Ajoutez des annotations pour bénéficier de la vérification statique
// et d'une meilleure autocomplétion dans l'éditeur.

//var est interdit en 2026
let isDone: boolean = false;
console.log(isDone);

let height: number = 6;
height = 12;
console.log(height);
// height = false;
// height = "Bonjour";

let firstname: string = "Vincent";
//Concaténation classique
let phrase1: string = "Bonjour " + firstname + ' !'; // on peut utiliser "" et '' indifféremment
console.log(phrase1);

//Template String (meilleur lisibilité)
let phrase2: string = `Au revoir ${firstname} !`;
console.log(phrase2);

// --------------------
// Fonctions simples
// --------------------
// Typage des paramètres et du retour : utile pour détecter
// les erreurs dès la compilation.

function greeterString(person: string) : string {
    return `Bonjour depuis la fonction ${person}`;
}

console.log(greeterString(firstname));