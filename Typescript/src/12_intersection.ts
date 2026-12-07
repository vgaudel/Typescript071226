// ============================================================
// INTERSECTION DE TYPES en TypeScript  ( A & B )
// ============================================================
// Une intersection COMBINE plusieurs types en un seul.
// Le résultat doit respecter TOUTES les propriétés de chaque type.
// On la note avec le " & " entre les types.


// ============================================================
// CAS 1 : Intersection simple
// ============================================================


// "EmployeComplet" doit avoir nom + age + email + telephone


// "Alice"
// "alice@exemple.com"


// ============================================================
// CAS 2 : Intersection pour enrichir un type existant
// ============================================================
// Cas courant : on a un type de base et on lui ajoute des
// propriétés supplémentaires sans modifier l'original.


// "Clavier — stock : 150"


// ============================================================
// CAS 3 : Intersection avec des interfaces
// ============================================================
// L'intersection fonctionne aussi avec des interfaces.


// DocumentSauvegarde doit avoir les propriétés des deux interfaces


// "Guide TypeScript"
// "Mon Jan 01 2024"


// ============================================================
// RÉSUMÉ : union vs intersection
// ============================================================
//  Union  A | B  => la variable est A OU B (l'un des deux)
//  Intersection A & B  => la variable est A ET B (les deux à la fois)
//
//  Union    : "je peux être l'un ou l'autre"   => flexibilité
//  Intersection : "je dois être les deux"       => richesse / composition
