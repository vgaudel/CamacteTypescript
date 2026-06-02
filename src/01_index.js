"use strict";
// ============================================================
// INTRODUCTION & BASES de TypeScript
// ============================================================
// Objectif : présenter rapidement la syntaxe de base et les
// annotations de type utiles pour démarrer un projet.
// Public : apprenants adultes avec une connaissance de base
// en JavaScript.
Object.defineProperty(exports, "__esModule", { value: true });
// Exécutez ce fichier après compilation pour voir les exemples.
console.log("HelloWorld depuis Typescript");
// --------------------
// Variables et types
// --------------------
// Ajoutez des annotations pour bénéficier de la vérification statique
// et d'une meilleure autocomplétion dans l'éditeur.
let isDone = false;
let height = 6;
height = 12; // réaffectation valide
let firstname = "Vincent";
//Concaténation classique
let phrase1 = "Bonjour " + firstname;
// Template String (meilleure lisibilité)
let phrase2 = `Au revoir ${firstname}`;
console.log(phrase1);
console.log(phrase2);
// --------------------
// Fonctions simples
// --------------------
// Typage des paramètres et du retour : utile pour détecter
// les erreurs dès la compilation.
function greeterString(person) {
    return "Bonjour depuis la fonction " + person;
}
console.log(greeterString(firstname));
//# sourceMappingURL=01_index.js.map