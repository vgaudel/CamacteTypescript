"use strict";
// ============================================================
// TUPLE en TypeScript
// ============================================================
// Un tuple est un tableau dont on fixe à l'avance :
//   - le nombre d'éléments
//   - le type de chaque élément à chaque position
// Contrairement à un tableau classique (number[]), chaque
// position a son propre type.
Object.defineProperty(exports, "__esModule", { value: true });
// --Déclaration d'un tuple --
let personne;
personne = ['Alexis', 38];
//personne = ['Alexis']; ERROR
//personne = [38,'Alexis']; ERROR
console.log(personne);
//accès aux éléments -> typescript connaît déjà le type de chaque élément du tableau
console.log(personne[0].toUpperCase());
console.log(personne[1].toFixed(2));
// --- Tuple avec label (TypeScript ≥ 4.0) ---
// Les labels améliorent la lisibilité mais ne changent pas le comportement
let coordonnees;
coordonnees = [12.5, 48.8, 200];
console.log(`Latitude : ${coordonnees[0]}, longitude : ${coordonnees[1]}, altitude : ${coordonnees[2]}`);
// --- Tuple optionnel ---
// le "?" rend le dernier élément facultatif 
let paire;
paire = ['Seule'];
paire = ['Duo', 42];
// --- Tableau de tuples (cas pratique) ---
// On peut typer un tableau dont chaque entrée est un tuple
const utilisateurs = [
    ["Bob", 25],
    ["Carla", 52],
    ["Dan", 19],
];
// Parcourrir le tableau et destructurer à la volée
utilisateurs.forEach(([nom, age]) => {
    console.log(nom + " a " + age + " ans");
});
//# sourceMappingURL=04_tuple.js.map