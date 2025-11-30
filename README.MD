# Marvel Backend

Backend Node.js servant d'intermédiaire entre l'application frontend et l'API Marvel afin de sécuriser la clé privée de l'API et contourner les restrictions CORS.

## 🚀 Aperçu

Ce backend expose plusieurs routes permettant de récupérer des personnages et comics depuis l'API Marvel sans exposer la clé API côté client.

## ✨ Fonctionnalités

- Proxy sécurisé vers l'API Marvel
- Hash automatique `ts + privateKey + publicKey`
- Gestion centralisée des appels Axios
- Routes optimisées pour les listes et les pages détaillées
- Protection des clés API via variables d'environnement

## 🛠 Stack Technique

- **Node.js**
- **Express**
- **Axios**

## 📦 Installation

```bash
npm install
```

## 🔧 Configuration

Créer un fichier `.env` à la racine du dossier backend :

```
API_KEY=xxxxxx
```

## ▶️ Lancement du serveur

```bash
npm start
```

## 📁 Structure du projet

```
index.js
routes/
  character.js
  characters.js
  comic.js
  comics.js
```

## 📡 Liste des routes

- `GET /character/:id`
- `GET /characters`
- `GET /comic/:id`
- `GET /comics`
- `GET /comics/:id`

## ❤️ Remerciements

Merci au bootcamp Le Reacteur et leur API Marvel pour le projet.
