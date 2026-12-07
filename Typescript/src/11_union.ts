// ============================================================
// UNION DE TYPES en TypeScript  ( A | B )
// ============================================================
// Une union permet à une variable d'accepter PLUSIEURS types.
// On la note avec le pipe " | " entre les types.


// ============================================================
// CAS 1 : Union simple
// ============================================================
// "identifiant" peut être un number OU un string


// OK
// OK aussi
// identifiant = true;   // ERREUR : boolean n'est pas dans l'union


// ============================================================
// CAS 2 : Utilisation avec un type guard
// ============================================================
// Quand on a une union, TypeScript ne sait pas quel type est actif.
// On doit vérifier avec "typeof" avant d'utiliser les méthodes.


        // Ici TypeScript SAIT que id est un string


        // Ici TypeScript SAIT que id est un number


// "ID texte : ABC-123"
// "ID numérique : 42"


// ============================================================
// CAS 3 : Union de types littéraux (valeurs exactes)
// ============================================================
// Très utile pour restreindre les valeurs possibles.
// Similaire à un enum, mais plus léger.


// deplacer("nord");


// ============================================================
// CAS 4 : Union d'objets (discriminated union)
// ============================================================
// Chaque membre de l'union partage une propriété "discriminante"
// (ici "type") qui permet de distinguer les cas.


// union des deux


        // TypeScript sait que "forme" est un Cercle ici


        // TypeScript sait que "forme" est un Rectangle ici


// "78.54"
// 24
