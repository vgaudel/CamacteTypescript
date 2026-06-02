"use strict";
// ============================================================
// ENUM en TypeScript
// ============================================================
// Un enum (énumération) permet de définir un ensemble de
// constantes nommées. Il remplace les "magic numbers" ou les
// chaînes répétées dans le code, rendant celui-ci plus lisible
// et moins sujet aux fautes de frappe.
Object.defineProperty(exports, "__esModule", { value: true });
// ============================================================
// CAS 1 : Enum numérique (le plus courant)
// ============================================================
// Par défaut, les valeurs commencent à 0 et s'incrémentent.
var Direction;
(function (Direction) {
    Direction[Direction["Haut"] = 0] = "Haut";
    Direction[Direction["Bas"] = 1] = "Bas";
    Direction[Direction["Gauche"] = 2] = "Gauche";
    Direction[Direction["Droite"] = 3] = "Droite";
})(Direction || (Direction = {}));
//On utilise le nom des constantes qui ont une valeur ar défaut comme des attributs
let deplacement = Direction.Haut;
console.log(deplacement); // affichera 0
console.log(Direction[0]); // afficher "Haut"
// Comparaison dans un if
if (deplacement === Direction.Haut) {
    console.log("On monte !"); // affiché car deplacement vaut Direction.Haut
}
// ============================================================
// CAS 2 : Enum numérique avec valeur de départ personnalisée
// ============================================================
// On peut forcer la première valeur ; les suivantes s'incrémentent.
var CodeHTTP;
(function (CodeHTTP) {
    CodeHTTP[CodeHTTP["OK"] = 200] = "OK";
    CodeHTTP[CodeHTTP["CreePar"] = 201] = "CreePar";
    CodeHTTP[CodeHTTP["NonTrouve"] = 404] = "NonTrouve";
    CodeHTTP[CodeHTTP["Erreur"] = 500] = "Erreur";
})(CodeHTTP || (CodeHTTP = {}));
console.log(CodeHTTP.OK); // 200
console.log(CodeHTTP.NonTrouve); // 404
function gererReponse(code) {
    switch (code) {
        case CodeHTTP.OK:
            console.log("Succès !");
            break;
        case CodeHTTP.NonTrouve:
            console.log("Ressource introuvable");
            break;
        case CodeHTTP.Erreur:
            console.log("Erreur interne du serveur");
            break;
        default:
            console.log(`Code non géré : ${code}`);
    }
}
gererReponse(CodeHTTP.OK);
gererReponse(CodeHTTP.Erreur);
// ============================================================
// CAS 3 : Enum de chaînes (string enum)
// ============================================================
// Chaque membre reçoit une valeur string explicite.
// Avantage : les valeurs sont lisibles lors du débogage
// (on voit "ADMIN" plutôt que 0 dans les logs).
var Role;
(function (Role) {
    Role["Admin"] = "ADMIN";
    Role["Editeur"] = "EDITEUR";
    Role["Lecteur"] = "LECTEUR";
})(Role || (Role = {}));
let monRole = Role.Admin;
console.log(monRole); // "ADMIN"
function afficherAcces(role) {
    if (role === Role.Admin) {
        console.log("Accès total autorisé.");
    }
    else if (role === Role.Editeur) {
        console.log("Peut modifier le contenu.");
    }
    else {
        console.log("Lecture seule.");
    }
}
afficherAcces(Role.Editeur); // "Peut modifier le contenu."
afficherAcces(Role.Lecteur); // "Lecture seule."
// ============================================================
// CAS 4 : Const enum (optimisation)
// ============================================================
// "const enum" est remplacé par ses valeurs directement dans
// le code compilé : aucun objet n'est généré en JavaScript.
// => Idéal pour les performances quand on n'a pas besoin
// de la correspondance inverse (Direction[0]).
var Saison;
(function (Saison) {
    Saison[Saison["Printemps"] = 0] = "Printemps";
    Saison[Saison["Ete"] = 1] = "Ete";
    Saison[Saison["Automne"] = 2] = "Automne";
    Saison[Saison["Hiver"] = 3] = "Hiver";
})(Saison || (Saison = {}));
let saisonActuelle = Saison.Ete;
// Après compilation, la ligne ci-dessus devient : let saisonActuelle = 1;
console.log(saisonActuelle); // 1
// ============================================================
// RÉSUMÉ : quand utiliser quoi ?
// ============================================================
// enum numérique  => ensemble de constantes ordonnées (priorités, codes)
// enum string     => valeurs lisibles dans les logs et les API
// const enum      => optimisation quand la correspondance inverse est inutile
// union de types  => alternative légère : type Dir = "haut" | "bas" | ...
//# sourceMappingURL=07_enum.js.map