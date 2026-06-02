// Correction commentée du TP — Gestion d'une bibliothèque de jeux vidéo
// Fichier: 14_tp_jeux.ts
// But: montrer les concepts TypeScript demandés pas-à-pas avec exemples

// -------------------------
// Étape 1 — Enum : les genres
// On utilise des valeurs string pour faciliter l'affichage.
enum Genre {
    Action = "Action",
    RPG = "RPG",
    Strategie = "Strategie",
    Sport = "Sport",
}

// -------------------------
// Étape 2 — Interface : définir un jeu
interface IJeu {
    readonly id: number; // readonly : l'id ne doit pas être modifié
    titre: string;
    genre: Genre;
    note: number; // attendu entre 0 et 20
    multijoueur?: boolean; // optionnel
}

// -------------------------
// Étape 3 — Type & intersection : jeu avec stock
type InfoStock = {
    quantite: number;
    magasin: string;
};

type JeuEnStock = IJeu & InfoStock;

// -------------------------
// Étape 4 — Tableau : créer la bibliothèque
// On fournit au moins 5 jeux variés pour pouvoir tester les fonctions.
const bibliotheque: JeuEnStock[] = [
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

const podium: [string, string, string] = [
    sortedByNoteDesc[0]!.titre,
    sortedByNoteDesc[1]!.titre,
    sortedByNoteDesc[2]!.titre,
];

// -------------------------
// Étape 6 — Fonctions typées

// a) rechercherParGenre : utiliser filter avec une fonction fléchée
function rechercherParGenre(jeux: JeuEnStock[], genre: Genre): JeuEnStock[] {
    return jeux.filter(j => j.genre === genre);
}

// b) calculerMoyenne : reduce avec fonction fléchée
function calculerMoyenne(jeux: JeuEnStock[]): number {
    if (jeux.length === 0) return 0;
    const total = jeux.reduce((acc, j) => acc + j.note, 0);
    return total / jeux.length;
}

// c) afficherJeu : formater une chaîne lisible
function afficherJeu(jeu: JeuEnStock): void {
    // On affiche le genre entre crochets, puis le titre, la note et le stock
    console.log(`[${jeu.genre.toUpperCase()}] ${jeu.titre} — Note: ${jeu.note}/20 — Stock: ${jeu.quantite} (${jeu.magasin})`);
}

// -------------------------
// Étape 7 — Union de types
function rechercherJeu(critere: string | number): JeuEnStock | undefined {
    if (typeof critere === 'string') {
        // recherche par titre (insensible à la casse simple)
        return bibliotheque.find(j => j.titre.toLowerCase() === critere.toLowerCase());
    } else {
        // recherche par id
        return bibliotheque.find(j => j.id === critere);
    }
}

// -------------------------
// Étape 8 — Unknown : données externes
function traiterDonneesExternes(data: unknown): string {
    if (typeof data === 'string') {
        return data.toUpperCase();
    }

    if (typeof data === 'object' && data !== null) {
        // Type guard plus précis : vérifier la présence de la propriété 'titre'
        const d = data as { titre?: unknown };
        if (typeof d.titre === 'string') return d.titre;
    }

    return 'Format inconnu';
}

// -------------------------
// Étape 9 — Never : exhaustivité
function assertUnreachable(x: never): never {
    throw new Error("Cas non couvert: " + JSON.stringify(x));
}

function decrireGenre(genre: Genre): string {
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
            return assertUnreachable(genre as never);
    }
}

// -------------------------
// Étape 10 — Fonctions fléchées & enchaînement
// Filtrer note >= 15, trier par note décroissante, afficher chaque jeu
function afficherTopInsignes(jeux: JeuEnStock[]): void {
    jeux
        .filter(j => j.note >= 15)
        .sort((a, b) => b.note - a.note)
        .forEach(j => afficherJeu(j));
}

// -------------------------
// Bonus — Paramètre par défaut & rest
function resumeBibliotheque(titre: string = 'Ma bibliothèque', ...jeux: JeuEnStock[]): void {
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

