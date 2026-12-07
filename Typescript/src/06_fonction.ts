// ============================================================
// FONCTIONS en TypeScript
// ============================================================
// TypeScript permet de typer les paramètres ET la valeur de
// retour d'une fonction. Si le type de retour ne correspond pas,
// une erreur est signalée dès la compilation.


// ============================================================
// CAS 1 : Fonction basique typée
// ============================================================
// On déclare le type de chaque paramètre et le type de retour
// après les parenthèses (ici "number").


    // TypeScript vérifie que le retour est bien un number


// 8
// additionner("3", 5); // ERREUR : "3" n'est pas un number


// ============================================================
// CAS 2 : Paramètres optionnels
// ============================================================
// Le "?" rend un paramètre optionnel. S'il est absent, il vaut
// "undefined" à l'intérieur de la fonction.


// ============================================================
// CAS 3 : Paramètres avec valeur par défaut
// ============================================================
// Si le paramètre est absent ou undefined, la valeur par défaut
// est utilisée. Plus besoin du "?" car le défaut couvre le cas.


//9
//27


// ============================================================
// CAS 4 : Paramètre rest (nombre variable d'arguments)
// ============================================================
// "...nombres" regroupe tous les arguments restants dans un tableau.
// Le type est "number[]" car on reçoit plusieurs numbers.


// ============================================================
// CAS 5 : Type de retour void
// ============================================================
// "void" indique que la fonction ne retourne aucune valeur utile.
// Utilisé pour les fonctions qui ont des effets de bord (console, DOM...).


    // pas de "return valeur" ici


// ============================================================
// CAS 6 : Surcharge de fonction (overloading)
// ============================================================
// On déclare plusieurs signatures possibles avant l'implémentation.
// TypeScript choisit la bonne signature selon les arguments reçus.


// ============================================================
// CAS 7 : Typage d'une variable de type fonction
// ============================================================
// On peut typer une variable pour qu'elle n'accepte QUE des
// fonctions ayant une signature précise.
