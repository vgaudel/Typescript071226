// ============================================================
// Unknown en TypeScript — notions et bonnes pratiques
// ============================================================


// à utiliser quand on ne connait pas à l'avance le type de valeur récupérée 


// Déclaration
let mystere: unknown;

// ---  Assignation : n'importe quel type est accepté ---

mystere = 42;
mystere = "Bonjour";
mystere = true;
mystere = {nom : "Alice"};

mystere = "Typescript ne nous empèche d'affecter une valeur quelconque, mais il nous demande de vérifier le type avant utilisation";
// console.log(mystere.toUpperCase());

if (typeof mystere === "string"){
    console.log(mystere.toUpperCase());
}

mystere = 100;
if (typeof mystere === "number"){
    console.log(mystere.toFixed(2));
}

function traiterReponseAPI(data: unknown){
    if (typeof data === "object" && data !== null && "nom" in data){
        console.log("Mystere contient le nom: " + data.nom);
    } else {
        console.log("Format de données inattendu");
    }
}

traiterReponseAPI("mystere");
traiterReponseAPI({nom: "Alice"});
traiterReponseAPI({prenom: "Alice"});
traiterReponseAPI({nom: 42});
traiterReponseAPI(42);
traiterReponseAPI(null);