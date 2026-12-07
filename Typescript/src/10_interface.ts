// ============================================================
// INTERFACE en TypeScript
// ============================================================
// Une interface définit un "contrat" : elle décrit la forme
// qu'un objet (ou une classe) DOIT respecter.
// Contrairement aux alias "type", les interfaces sont
// extensibles (on peut les fusionner et les étendre).


// ============================================================
// CAS 1 : Interface simple
// ============================================================
// On déclare les propriétés et leurs types.
// Toute variable de ce type DOIT avoir ces propriétés.


// "Milo a 3 ans"


// ============================================================
// CAS 2 : Propriété optionnelle et readonly
// ============================================================


    // ne peut pas être modifié après création


    // optionnel : peut être absent


// user.id = 2; // ERREUR : id est readonly
// undefined (absent, mais autorisé)


// ============================================================
// CAS 3 : Méthodes dans une interface
// ============================================================
// On peut déclarer des méthodes en précisant les types
// des paramètres et du retour. L'objet devra les implémenter.


    // méthode sans paramètre


    // méthode avec paramètre


// Implémentation concrète de l'interface Forme pour un cercle


        // rayon fixé à 5 pour l'exemple


// "Cercle rouge, aire = 78.54"
// "Cercle rouge"


// ============================================================
// CAS 4 : Extension d'interface (héritage)
// ============================================================
// Une interface peut étendre une ou plusieurs autres interfaces.
// Elle hérite de toutes leurs propriétés.


    // hérite de marque et vitesseMax
    // propriété supplémentaire


// "Tesla en charge..."


// ============================================================
// CAS 5 : Implémentation d'une interface par une classe
// ============================================================
// Le mot-clé "implements" force une classe à respecter
// le contrat défini par l'interface. TypeScript vérifie que
// toutes les propriétés et méthodes requises sont présentes.


    // toute classe qui implemente doit fournir cette méthode


        // JSON.stringify convertit l'objet en chaîne JSON


// {"id":1,"nom":"Clavier mécanique","prix":89.99}


// ============================================================
// CAS 6 : Fusion de déclarations (declaration merging)
// ============================================================
// Unique aux interfaces : si on redéclare une interface
// avec le même nom, TypeScript FUSIONNE les deux déclarations.
// Très utile pour étendre des types venant de bibliothèques externes.


    // s'ajoute à la déclaration précédente


// Configuration regroupe maintenant "langue" ET "theme"


// { langue: "fr", theme: "sombre" }


// ============================================================
// RÉSUMÉ : interface vs type
// ============================================================
// | Fonctionnalité              | interface | type  |
// |-----------------------------|-----------|-------|
// | Décrire un objet            |    ✅     |  ✅   |
// | Étendre (extends)           |    ✅     |  ✅   |
// | Fusion de déclarations      |    ✅     |  ❌   |
// | Implémenter dans une classe |    ✅     |  ✅   |
// | Union / intersection        |    ❌     |  ✅   |
// | Types primitifs / tuples    |    ❌     |  ✅   |
// => Préférer "interface" pour les objets et les classes.
// => Préférer "type" pour les unions, intersections et alias simples.
