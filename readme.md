# Exercice : Migration Backend Express vers TypeScript

## Contexte
Vous avez récupéré un petit projet backend écrit initialement en JavaScript (utilisant CommonJS `require`), mais architecturé en plusieurs fichiers (routes, controllers, utils).
Les fichiers ont été renommés en `.ts`, mais ils sont remplis d'erreurs de typage car la configuration TypeScript est en mode strict (`strict: true` et `noImplicitAny: true`).

Votre mission est de typer correctement ce projet sans utiliser de classes, en exploitant les fonctionnalités avancées de TypeScript.

## Structure du projet
- `src/index.ts` : Point d'entrée de l'application.
- `src/db.ts` : Simule la base de données (l'inventaire).
- `src/routes/` : Définition des routes Express.
- `src/controllers/` : Logique métier des routes.
- `src/utils.ts` : Fonctions utilitaires génériques.

## Objectifs Pédagogiques
- Définir des interfaces et des types (Unions, Intersections).
- Utiliser les Generics pour standardiser les réponses API.
- Manipuler les Utility Types (`Omit`, `Partial`).
- Utiliser `keyof` pour des fonctions dynamiques sûres.
- Typer les requêtes et réponses Express.
- Migrer de `require/module.exports` vers `import/export`.

## Instructions

1. **Installation**
   - Lancez `npm install` pour installer les dépendances.

2. **Migration des Modules (Imports/Exports)**
   - Dans tous les fichiers, remplacez les `require` par des `import`.
   - Remplacez les `module.exports` par des `export` ou `export default`.

3. **Définition des Types (Modèle)**
   - Dans un nouveau fichier (ex: `src/types.ts`) ou dans `src/db.ts`, définissez les types de données :
     - Interface `BaseItem` (`id`, `name`, `value`).
     - Interfaces spécifiques `Weapon`, `Armor`, `Potion`.
     - Union Type `Item`.
   - Typez correctement le tableau `inventory` dans `src/db.ts`.

4. **Typage des Utilitaires (src/utils.ts)**
   - Définissez une interface `ApiResponse<T>`.
   - Typez la fonction `createResponse` avec un Generic.
   - Typez la fonction `pluck` avec `<T, K>` et `keyof`.

5. **Typage du Controller (src/controllers/inventoryController.ts)**
   - Importez les types `Request` et `Response` d'Express.
   - Appliquez les types aux fonctions (`getAll`, `getOne`, etc.).
   - Utilisez `ApiResponse` pour typer le retour `res.json(...)`.
   - Utilisez `Omit` pour le body de la création d'item.

6. **Vérification**
   - Lancez `npm run build` pour vérifier la compilation.
   - Lancez `npm run dev` pour tester.