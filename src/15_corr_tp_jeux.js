"use strict";
// Correction commentée du TP — Gestion d'une bibliothèque de jeux vidéo
// Fichier: 14_tp_jeux.ts
// But: montrer les concepts TypeScript demandés pas-à-pas avec exemples
Object.defineProperty(exports, "__esModule", { value: true });
// -------------------------
// Étape 1 — Enum : les genres
// On utilise des valeurs string pour faciliter l'affichage.
var Genre;
(function (Genre) {
    Genre["Action"] = "Action";
    Genre["RPG"] = "RPG";
    Genre["Strategie"] = "Strategie";
    Genre["Sport"] = "Sport";
})(Genre || (Genre = {}));
// -------------------------
// Étape 4 — Tableau : créer la bibliothèque
// On fournit au moins 5 jeux variés pour pouvoir tester les fonctions.
const bibliotheque = [
    { id: 1, titre: "Zelda: Breath", genre: Genre.Action, note: 18, multijoueur: false, quantite: 5, magasin: "Fnac" },
    { id: 2, titre: "Final RPG", genre: Genre.RPG, note: 17, multijoueur: true, quantite: 3, magasin: "Micromania" },
    { id: 3, titre: "Foot Pro 2024", genre: Genre.Sport, note: 12, multijoueur: true, quantite: 10, magasin: "Amazon" },
    { id: 4, titre: "War Strategy", genre: Genre.Strategie, note: 16, multijoueur: false, quantite: 2, magasin: "Leclerc" },
    { id: 5, titre: "Indie Adventure", genre: Genre.Action, note: 14, quantite: 7, magasin: "Itch.io" },
];
// -------------------------
// Étape 5 — Tuple : le podium
// On trie une copie pour ne pas modifier l'ordre original de `bibliotheque`.
const sortedByNoteDesc = [...bibliotheque].sort((a, b) => b.note - a.note);
const podium = [
    sortedByNoteDesc[0].titre,
    sortedByNoteDesc[1].titre,
    sortedByNoteDesc[2].titre,
];
// -------------------------
// Étape 6 — Fonctions typées
// a) rechercherParGenre : utiliser filter avec une fonction fléchée
function rechercherParGenre(jeux, genre) {
    return jeux.filter(j => j.genre === genre);
}
// b) calculerMoyenne : reduce avec fonction fléchée
function calculerMoyenne(jeux) {
    if (jeux.length === 0)
        return 0;
    const total = jeux.reduce((acc, j) => acc + j.note, 0);
    return total / jeux.length;
}
// c) afficherJeu : formater une chaîne lisible
function afficherJeu(jeu) {
    // On affiche le genre entre crochets, puis le titre, la note et le stock
    console.log(`[${jeu.genre.toUpperCase()}] ${jeu.titre} — Note: ${jeu.note}/20 — Stock: ${jeu.quantite} (${jeu.magasin})`);
}
// -------------------------
// Étape 7 — Union de types
function rechercherJeu(critere) {
    if (typeof critere === 'string') {
        // recherche par titre (insensible à la casse simple)
        return bibliotheque.find(j => j.titre.toLowerCase() === critere.toLowerCase());
    }
    else {
        // recherche par id
        return bibliotheque.find(j => j.id === critere);
    }
}
// -------------------------
// Étape 8 — Unknown : données externes
function traiterDonneesExternes(data) {
    if (typeof data === 'string') {
        return data.toUpperCase();
    }
    if (typeof data === 'object' && data !== null) {
        // Type guard plus précis : vérifier la présence de la propriété 'titre'
        const d = data;
        if (typeof d.titre === 'string')
            return d.titre;
    }
    return 'Format inconnu';
}
// -------------------------
// Étape 9 — Never : exhaustivité
function assertUnreachable(x) {
    throw new Error("Cas non couvert: " + JSON.stringify(x));
}
function decrireGenre(genre) {
    switch (genre) {
        case Genre.Action:
            return 'Jeux rapides et orientés vers l\'action et les réflexes.';
        case Genre.RPG:
            return 'Jeux axés sur la progression du personnage et l\'histoire.';
        case Genre.Strategie:
            return 'Jeux demandant planification, gestion et tactique.';
        case Genre.Sport:
            return 'Simulations de sports ou compétitions sportives.';
        default:
            return assertUnreachable(genre);
    }
}
// -------------------------
// Étape 10 — Fonctions fléchées & enchaînement
// Filtrer note >= 15, trier par note décroissante, afficher chaque jeu
function afficherTopInsignes(jeux) {
    jeux
        .filter(j => j.note >= 15)
        .sort((a, b) => b.note - a.note)
        .forEach(j => afficherJeu(j));
}
// -------------------------
// Bonus — Paramètre par défaut & rest
function resumeBibliotheque(titre = 'Ma bibliothèque', ...jeux) {
    const count = jeux.length;
    const moyenne = calculerMoyenne(jeux);
    console.log(`=== ${titre} ===`);
    console.log(`${count} jeux — Moyenne : ${moyenne.toFixed(2)}/20`);
}
// -------------------------
// Petits tests / démonstrations pour illustrer l'utilisation
console.log('--- Podium ---');
console.log(podium.join(' | '));
console.log('\n--- Recherche par genre: Action ---');
rechercherParGenre(bibliotheque, Genre.Action).forEach(afficherJeu);
console.log('\n--- Moyenne de la bibliothèque ---');
console.log(calculerMoyenne(bibliotheque).toFixed(2));
console.log('\n--- Rechercher jeu ("Zelda: Breath") ---');
console.log(rechercherJeu('Zelda: Breath'));
console.log('\n--- Traiter données externes ---');
console.log(traiterDonneesExternes('zelda'));
console.log(traiterDonneesExternes({ titre: 'Mario' }));
console.log(traiterDonneesExternes(42));
console.log('\n--- Décrire genre ---');
console.log(decrireGenre(Genre.RPG));
console.log('\n--- Top (note >= 15) ---');
afficherTopInsignes(bibliotheque);
console.log('\n--- Résumé (bonus) ---');
resumeBibliotheque('Collection perso', ...bibliotheque);
//# sourceMappingURL=15_corr_tp_jeux.js.map