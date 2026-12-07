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


// myNumbers = [1, "deux"];


//Méthodes courantes 


//[ 2, 4, 6, 8 ]


// --------------------
// Immutabilité et readonly
// --------------------
// Pour éviter les modifications accidentelles, utilisez `readonly`.


// jours.push("jeudi"); // ERREUR : readonly interdit les mutations


// Exemples de duplication de tableau readOnly toujours possible


// --------------------
// Astuces pédagogiques
// --------------------
// - Préférez des types précis pour les tableaux publics.
// - Utilisez `ReadonlyArray<T>` si vous souhaitez exposer sans
//   permettre la modification.
// - Pour des collections hétérogènes, envisagez les tuples plutôt
//   que `Array<any>` pour garder de la sécurité de type.
