// TODO: Créer un type générique ApiResponse<T> pour standardiser les réponses
// La réponse doit contenir : success (boolean), data (T), et timestamp (Date)
const createResponse = (data, success = true) => {
    return {
        success,
        data,
        timestamp: new Date()
    };
};

// TODO: Typer fonction utilitaire "pluck"
// Elle prend un tableau d'objets et une clé, et retourne un tableau des valeurs de cette clé.
// Utilisez Generics et keyof pour assurer la sécurité du type.
// Exemple: pluck(inventory, 'name') doit renvoyer un tableau de strings.
const pluck = (items, key) => {
    return items.map(item => item[key]);
};

module.exports = { createResponse, pluck };
