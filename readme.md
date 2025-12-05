# Exercice : Migration Backend Express vers TypeScript

## Contexte
Vous avez récupéré un petit projet backend écrit initialement en JavaScript (utilisant CommonJS `require`). Le fichier a été renommé en `.ts`, mais il est rempli d'erreurs de typage car la configuration TypeScript est en mode strict (`strict: true` et `noImplicitAny: true`).

Votre mission est de typer correctement ce fichier sans utiliser de classes, en exploitant les fonctionnalités avancées de TypeScript.

## Objectifs Pédagogiques
- Définir des interfaces et des types (Unions, Intersections).
- Utiliser les Generics pour standardiser les réponses API.
- Manipuler les Utility Types (`Omit`, `Partial`).
- Utiliser `keyof` pour des fonctions dynamiques sûres.
- Typer les requêtes et réponses Express.

## Instructions

1. **Installation**
   - Lancez `npm install` pour installer les dépendances définies dans `package.json`.

2. **Conversion des imports**
   - Remplacez les `const ... = require(...)` par des `import ... from ...` (ES Modules).

3. **Définition des Types (Modèle)**
   - Créez un type ou une interface `BaseItem` contenant les champs communs (`id`, `name`, `value`).
   - Créez des types spécifiques pour les variantes :
     - `Weapon` (a une propriété `durability: number` et `type: 'weapon'`).
     - `Armor` (a une propriété `durability: number` et `type: 'armor'`).
     - `Potion` (a une propriété `effect: string` et `type: 'potion'`).
   - Créez un type union `Item` qui regroupe ces trois possibilités.

4. **Typage des Réponses (Generics)**
   - Définissez une interface `ApiResponse<T>` pour la structure retournée par la fonction `createResponse`.
   - Typez la fonction `createResponse` pour qu'elle utilise ce générique.

5. **Typage Express**
   - Importez les types `Request` et `Response` depuis `express`.
   - Appliquez-les aux callbacks des routes (`app.get`, `app.post`, etc.).

6. **Refactoring des fonctions utilitaires**
   - **`pluck`** : Cette fonction est dangereuse en JS. Typez-la avec des Generics `<T, K>` et `keyof` pour garantir que la clé passée existe bien dans les objets du tableau.
   - **`app.post('/inventory')`** : Le body de la requête ne contient pas l'ID (créé par le serveur). Utilisez l'Utility Type `Omit` pour définir le type attendu dans `req.body`.

7. **Vérification**
   - Lancez `npm run build` pour vérifier qu'il n'y a plus d'erreurs de compilation.
   - Lancez `npm run dev` pour tester le serveur.

## Commandes
- `npm run dev` : Lance le serveur en mode développement (recharge automatique).
- `npm run build` : Compile le projet TypeScript en JavaScript.
- `npm start` : Lance le projet compilé.
