// ============================================================
// ARRAY (tableaux) en TypeScript
// ============================================================
// Objectif : comprendre les différentes syntaxes, opérations
// courantes et pièges pour manipuler des tableaux typés.


// Deux syntaxes : `type[]` ou `Array<type>` — choisissez celle
// qui vous semble la plus lisible pour votre équipe.


// --------------------
// Déclaration et affectation
// --------------------

let myNumbers: number[];
myNumbers = [1, 2, 3];

// myNumbers = [1, "deux"];
console.log(myNumbers);

myNumbers.forEach(n => console.log("forEach: " + n));

//Méthodes courantes 

let fruits: string[] = ["Pomme", "Fraise", "Banane"];
fruits.push("Poire");
console.log(fruits);
// fruits.push(4);
myNumbers.push(4);

let myDoubles: number[] = myNumbers.map(n => n*2);//[ 2, 4, 6, 8 ]
let myBigNumbers: number[] = myNumbers.filter(n => n > 2);
let trouve: number | undefined = myNumbers.find(n => n===5);

console.log(myDoubles);
console.log(myBigNumbers);
console.log(trouve);



// --------------------
// Immutabilité et readonly
// --------------------
// Pour éviter les modifications accidentelles, utilisez `readonly`.
const jours: readonly string[] = ["Lundi", "Mardi", "Mercredi"];

// jours.push("jeudi"); // ERREUR : readonly interdit les mutations


// Exemples de duplication de tableau readOnly toujours possible
let jours2: string[] = [...jours];
let jours3: string[] = jours.map(n => n);
jours2.push("Jeudi");
jours3.push("Jeudi");
jours3.push("Vendredi");
console.log(jours2);
console.log(jours3);



// --------------------
// Astuces pédagogiques
// --------------------
// - Préférez des types précis pour les tableaux publics.
// - Utilisez `ReadonlyArray<T>` si vous souhaitez exposer sans
//   permettre la modification.
// - Pour des collections hétérogènes, envisagez les tuples plutôt
//   que `Array<any>` pour garder de la sécurité de type.
