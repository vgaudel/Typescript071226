// ============================================================
// NEVER en TypeScript
// ============================================================
// "never" représente un type qui ne peut JAMAIS avoir de valeur.
// Il est utilisé dans deux situations principales :
//   1. Une fonction qui ne se termine JAMAIS (throw ou boucle infinie)
//   2. Un cas qui est théoriquement impossible (exhaustivité)


// ============================================================
// CAS 1 : Fonction qui lance toujours une erreur
// ============================================================
// Cette fonction ne retourne rien car elle lève toujours une exception.
// TypeScript infère automatiquement le type de retour "never".


    // L'exécution s'arrête ici, pas de retour possible


// Utilisation : on appelle lancerErreur quand une situation est impossible


        // never => interrompt le flux


    // TypeScript sait qu'on arrive ici seulement si b !== 0


// 5


// ============================================================
// CAS 2 : Boucle infinie => jamais de retour
// ============================================================
// Une boucle while(true) sans break ne se termine jamais non plus.
// Décommenter pour tester (elle tourne indéfiniment !)
// function boucleInfinie(): never {
//     while (true) {
//         // traitement continu...
//     }
// }


// ============================================================
// CAS 3 : Exhaustivité (le plus puissant !)
// ============================================================
// TypeScript peut détecter si on oublie de traiter un cas dans un switch.


            // Si tous les cas sont traités, TypeScript infère que
            // "couleur" est de type "never" ici => impossible d'arriver là.
            // Si on ajoute "jaune" au type Couleur sans mettre de case,
            // TypeScript signalera une erreur sur la ligne suivante !


// "La couleur rouge, chaleureuse"
// "La couleur bleue, apaisante"


// ============================================================
// RÉSUMÉ : never vs void vs undefined
// ============================================================
// void       => la fonction se termine mais ne retourne rien d'utile
// undefined  => la fonction retourne explicitement undefined
// never      => la fonction ne se termine JAMAIS (throw ou boucle infinie)


// function jamais(): never {
//     throw new Error("Je ne retourne jamais");
// }
