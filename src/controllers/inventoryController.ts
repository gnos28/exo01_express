const { inventory } = require('../db');
const { createResponse, pluck } = require('../utils');

// TODO: Typer req et res avec les types d'Express
const getAll = (req, res) => {
    // TODO: Utiliser le générique ici pour dire que data est un tableau d'Items
    res.json(createResponse(inventory));
};

const getOne = (req, res) => {
    const id = parseInt(req.params.id);
    const item = inventory.find(i => i.id === id);

    if (!item) {
        return res.status(404).json(createResponse(null, false));
    }

    res.json(createResponse(item));
};

// TODO: Typer le body de la requête.
// Astuce: L'utilisateur ne fournit pas l'ID, il est généré automatiquement.
// Utilisez un Utility Type pour exclure 'id' du type Item.
const create = (req, res) => {
    const newItem = req.body;
    
    const newId = inventory.length > 0 ? Math.max(...inventory.map(i => i.id)) + 1 : 1;
    
    // TODO: S'assurer que le nouvel objet respecte la structure (avec l'id ajouté)
    const itemWithId = { ...newItem, id: newId };
    
    inventory.push(itemWithId);
    
    res.status(201).json(createResponse(itemWithId));
};

const getNames = (req, res) => {
    const names = pluck(inventory, 'name');
    res.json(createResponse(names));
};

module.exports = { getAll, getOne, create, getNames };
