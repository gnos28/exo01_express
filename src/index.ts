const express = require('express');

const app = express();
app.use(express.json());

// Simulation d'une base de données
// TODO: Typer correctement ce tableau (Tableau d'objets Item)
let inventory = [
    { id: 1, name: "Épée Rouillée", type: "weapon", value: 10, durability: 50 },
    { id: 2, name: "Potion de Soin", type: "potion", value: 20, effect: "heal" },
    { id: 3, name: "Bouclier de Bois", type: "armor", value: 15, durability: 80 }
];

// TODO: Créer un type générique ApiResponse<T> pour standardiser les réponses
// La réponse doit contenir : success (boolean), data (T), et timestamp (Date)
const createResponse = (data, success = true) => {
    return {
        success,
        data,
        timestamp: new Date()
    };
};

// TODO: Typer req et res avec les types d'Express
app.get('/inventory', (req, res) => {
    // TODO: Utiliser le générique ici pour dire que data est un tableau d'Items
    res.json(createResponse(inventory));
});

app.get('/inventory/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = inventory.find(i => i.id === id);

    if (!item) {
        return res.status(404).json(createResponse(null, false));
    }

    res.json(createResponse(item));
});

// TODO: Typer le body de la requête.
// Astuce: L'utilisateur ne fournit pas l'ID, il est généré automatiquement.
// Utilisez un Utility Type pour exclure 'id' du type Item.
app.post('/inventory', (req, res) => {
    const newItem = req.body;
    
    const newId = inventory.length > 0 ? Math.max(...inventory.map(i => i.id)) + 1 : 1;
    
    // TODO: S'assurer que le nouvel objet respecte la structure (avec l'id ajouté)
    const itemWithId = { ...newItem, id: newId };
    
    inventory.push(itemWithId);
    
    res.status(201).json(createResponse(itemWithId));
});

// TODO: Typer fonction utilitaire "pluck"
// Elle prend un tableau d'objets et une clé, et retourne un tableau des valeurs de cette clé.
// Utilisez Generics et keyof pour assurer la sécurité du type.
// Exemple: pluck(inventory, 'name') doit renvoyer un tableau de strings.
const pluck = (items, key) => {
    return items.map(item => item[key]);
};

// Route de test pour la fonction pluck
app.get('/names', (req, res) => {
    const names = pluck(inventory, 'name');
    res.json(createResponse(names));
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
