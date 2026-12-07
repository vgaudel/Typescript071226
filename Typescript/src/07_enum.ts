// ============================================================
// ENUM en TypeScript
// ============================================================
// Un enum (énumération) permet de définir un ensemble de
// constantes nommées. Il remplace les "magic numbers" ou les
// chaînes répétées dans le code, rendant celui-ci plus lisible
// et moins sujet aux fautes de frappe.


// ============================================================
// CAS 1 : Enum numérique (le plus courant)
// ============================================================
// Par défaut, les valeurs commencent à 0 et s'incrémentent.


    // 0
    // 1
    // 2
    // 3


//On utilise le nom des constantes qui ont une valeur ar défaut comme des attributs


// affichera 0
// afficher "Haut"


// Comparaison dans un if


    // affiché car deplacement vaut Direction.Haut


// ============================================================
// CAS 2 : Enum numérique avec valeur de départ personnalisée
// ============================================================
// On peut forcer la première valeur ; les suivantes s'incrémentent.
