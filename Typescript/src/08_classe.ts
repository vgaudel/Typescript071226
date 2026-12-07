// ============================================================
// CLASSES & MODIFICATEURS DE VISIBILITÉ en TypeScript
// ============================================================
// Une classe est un "modèle" qui décrit la structure et le
// comportement d'un type d'objet. TypeScript ajoute à la classe
// JavaScript le typage statique et les modificateurs d'accès
// (public, private, protected, readonly...).


// ============================================================
// CAS 1 : Déclaration d'une classe simple
// ============================================================
// - "class" déclare la classe.
// - Les propriétés sont déclarées AVANT le constructeur, avec
//   leur type. Le constructeur initialise les propriétés.
// - On crée une instance avec "new".


    //Attributs


    //Constructeur


    //Méthodes spécifiques
    // Un opérateur ternaire prend 3 opérandes : une condition ? résultat si vrai : résultat sinon


// ============================================================
// CAS 2 : public (par défaut)
// ============================================================
// "public" = accessible PARTOUT : depuis l'instance, depuis
// les classes filles et depuis l'extérieur.
// C'est la visibilité par défaut si on n'écrit rien.


    // explicite
    // implicite : public aussi


// accès libre depuis l'extérieur


// ============================================================
// CAS 3 : private — accès interne uniquement
// ============================================================
// "private" = accessible UNIQUEMENT à l'intérieur de la classe.
// Pratique pour cacher des détails d'implémentation.


    // inaccessible depuis l'extérieur


    // Méthode publique pour interagir avec la donnée privée


// 150
// console.log(compte.solde);    // ❌ ERREUR : 'solde' est private


// ============================================================
// CAS 4 : protected — accessible aux classes filles
// ============================================================
// "protected" = accessible dans la classe ET ses sous-classes,
// mais PAS depuis l'extérieur.


    // visible par les enfants


        // accès autorisé à "nom" car protected


// "Rex dit : Wouf !"
//console.log(rex.nom);   // ❌ ERREUR : 'nom' est protected


// ============================================================
// CAS 5 : readonly — propriété en lecture seule
// ============================================================
// "readonly" interdit la modification APRÈS l'initialisation.
// Se combine avec public / private / protected.


    // ne peut être modifié après le constructeur


// ✅ autorisé
// l.isbn = "000";        // ❌ ERREUR : readonly


// ============================================================
// CAS 6 : Raccourci du constructeur (parameter properties)
// ============================================================
// On peut DÉCLARER + INITIALISER une propriété directement dans
// les paramètres du constructeur en ajoutant un modificateur.
// Cela évite la duplication "déclaration + this.x = x".


// "Marc (#42) : 15/20"
// ✅ public
// console.log(e.note);    // ❌ private


// ============================================================
// CAS 7 : getter / setter
// ============================================================
// Les "get" et "set" permettent d'exposer une propriété tout
// en contrôlant la lecture et l'écriture (validation, calcul...).


    // Propriété calculée en lecture seule


// utilise le setter
// 25 (getter)
// 77


// ============================================================
// CAS 8 : static — membre attaché à la classe, pas à l'instance
// ============================================================
// Une propriété ou méthode "static" appartient à la CLASSE.
// On y accède sans créer d'instance.


// 3.14159
// 16


// ============================================================
// CAS 9 : abstract — classe / méthode à implémenter
// ============================================================
// Une classe "abstract" ne peut PAS être instanciée directement.
// Les méthodes "abstract" doivent être implémentées par les filles.


    // contrat à respecter


// "Forme bleu d'aire 25"
// new Forme("rouge");             // ❌ ERREUR : classe abstraite


// ============================================================
// RÉSUMÉ : modificateurs de visibilité
// ============================================================
// | Modificateur | Accès interne | Sous-classes | Extérieur |
// |--------------|---------------|--------------|-----------|
// | public       |      ✅       |     ✅       |    ✅     |
// | protected    |      ✅       |     ✅       |    ❌     |
// | private      |      ✅       |     ❌       |    ❌     |
// | readonly     |   lecture seule après initialisation       |
// | static       |   appartient à la classe, pas à l'instance |
// | abstract     |   doit être implémenté par une sous-classe |
//
// Bonnes pratiques :
// - Mettre "private" par défaut, exposer le minimum nécessaire.
// - Préférer les "parameter properties" pour réduire le bruit.
// - Utiliser "readonly" pour les identifiants et données immuables.
// - Utiliser "abstract" pour définir un contrat partagé entre classes.
