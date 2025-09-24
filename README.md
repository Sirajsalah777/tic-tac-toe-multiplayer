# 🎮 Tic-Tac-Toe Multijoueur

Un jeu de morpion multijoueur en temps réel avec une interface moderne et intuitive.

## ✨ Fonctionnalités

- 🎯 **Jeu multijoueur en temps réel** - Jouez avec vos amis via WebSocket
- 🏠 **Système de salles privées** - Créez ou rejoignez des parties avec un ID unique
- 📱 **Interface responsive** - Optimisé pour desktop et mobile
- 🎨 **Design moderne** - Interface épurée avec thème violet et jaune
- ⚡ **Communication instantanée** - Pas de délai grâce à Socket.IO

## 🚀 Installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/votre-username/tic-tac-toe-multiplayer.git
   cd tic-tac-toe-multiplayer
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer le serveur**
   ```bash
   npm start
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:3001
   ```

## 🎲 Comment jouer

1. **Créer une partie** : Entrez un ID de salle personnalisé
2. **Rejoindre** : Un autre joueur peut rejoindre avec le même ID
3. **Jouer** : Cliquez sur une case pour placer votre symbole (X ou O)
4. **Gagner** : Alignez 3 symboles identiques pour gagner !

## 🛠️ Technologies utilisées

- **Frontend** : HTML5, CSS3, JavaScript
- **Backend** : Node.js, Express.js
- **Communication** : Socket.IO
- **Police** : Orbitron (Google Fonts)

## 📁 Structure du projet

```
tic-tac-toe-multiplayer/
├── public/
│   └── index.html          # Interface utilisateur
├── game.js                 # Logique du jeu (IA)
├── server.js               # Serveur WebSocket
├── package.json            # Dépendances
└── README.md              # Documentation
```

## 🎯 États du jeu

- **En attente** : Recherche d'un adversaire
- **En cours** : Partie active
- **Victoire** : Un joueur a gagné
- **Match nul** : Grille pleine sans gagnant

## 🔧 Scripts disponibles

```bash
npm start    # Lance le serveur sur le port 3001
```

## 🌐 Déploiement

Le projet peut être déployé sur :
- **Heroku** : `git push heroku main`
- **Vercel** : Connectez votre repository GitHub
- **Netlify** : Déploiement automatique

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commit vos changements
4. Push vers la branche
5. Ouvrir une Pull Request

## 📞 Support

Si vous rencontrez des problèmes, ouvrez une issue sur GitHub.

---

**Amusez-vous bien ! 🎉**
