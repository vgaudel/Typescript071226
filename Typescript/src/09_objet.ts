// ============================================================
// OBJETS en TypeScript
// ============================================================
// En TypeScript, on peut typer la structure d'un objet
// directement en ligne, via un alias (type) ou via une interface.
// Ici on se concentre sur le typage inline et les alias "type".


// ============================================================
// CAS 1 : Typage inline d'un objet
// ============================================================
// On décrit la forme de l'objet directement après le ":"


// produit = {nom : "Souris"};


// ============================================================
// CAS 2 : Propriété optionnelle
// ============================================================
// Le "?" rend une propriété facultative dans l'objet.


// OK sans description
// OK aussi


// ============================================================
// CAS 3 : Propriété en lecture seule (readonly)
// ============================================================
// "readonly" empêche la modification d'une propriété après création.


// OK : timeout n'est pas readonly
// config.apiUrl = "autre"; // ERREUR : apiUrl est readonly


// ============================================================
// CAS 4 : Alias de type (type alias)
// ============================================================
// "type" permet de nommer une forme d'objet et de la réutiliser.
// Pratique pour éviter de réécrire la même structure partout.


// ============================================================
// CAS 5 : Index signature (objet à clés dynamiques)
// ============================================================
// Quand les clés ne sont pas connues à l'avance, on utilise
// une "index signature" : [cle: string]: type


    // toutes les valeurs doivent être des strings


// OK : on peut ajouter dynamiquement
// "cat"


// ============================================================
// CAS 6 : Déstructuration d'objet typée
// ============================================================


// Déstructuration avec renommage de variable


// "Bob gagne 3500 €/mois"


// ============================================================
// CAS 7 : Spread et fusion d'objets
// ============================================================
// L'opérateur spread (...) copie les propriétés d'un objet.


// On crée un nouvel objet en fusionnant base avec des modifications.
// "base" n'est PAS modifié (immutabilité).


// "Designer"    (inchangé)
// "Lead Designer"
