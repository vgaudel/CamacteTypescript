"use strict";
// ============================================================
// ARRAY (tableaux) en TypeScript
// ============================================================
// Objectif : comprendre les différentes syntaxes, opérations
// courantes et pièges pour manipuler des tableaux typés.
Object.defineProperty(exports, "__esModule", { value: true });
// Deux syntaxes : `type[]` ou `Array<type>` — choisissez celle
// qui vous semble la plus lisible pour votre équipe.
// --------------------
// Déclaration et affectation
// --------------------
let numbers;
numbers = [1, 2, 3];
//numbers = [1, "deux"]; erreur : type incompatible
numbers.forEach(n => console.log(n));
// Syntaxe alternative
let fruits = ["pomme", "banane", "cerise"];
fruits.forEach(f => console.log("Je mange une " + f));
// --------------------
// Méthodes courantes
// --------------------
numbers.push(4);
// numbers.push("cinq"); // ERREUR
const doubles = numbers.map(n => n * 2); // [2, 4, 6, 8]
const grands = numbers.filter(n => n > 2); // [3, 4]
const trouve = numbers.find(n => n === 7); // 3 ou undefined
console.log(doubles);
console.log(grands);
console.log(trouve);
// --------------------
// Immutabilité et readonly
// --------------------
// Pour éviter les modifications accidentelles, utilisez `readonly`.
const jours = ["lundi", "mardi", "mercredi"];
// jours.push("jeudi"); // ERREUR : readonly interdit les mutations
// --------------------
// Astuces pédagogiques
// --------------------
// - Préférez des types précis pour les tableaux publics.
// - Utilisez `ReadonlyArray<T>` si vous souhaitez exposer sans
//   permettre la modification.
// - Pour des collections hétérogènes, envisagez les tuples plutôt
//   que `Array<any>` pour garder de la sécurité de type.
//# sourceMappingURL=03_array.js.map