# VibeQuest 🔥

Application web React qui aide l'utilisateur à trouver son activité parfaite selon son humeur, façon Tinder.

## Stack

- React 18 + Vite
- Tailwind CSS (dark mode inclus)
- Framer Motion (cartes swipables)
- html-to-image (export Pass VIP en PNG)

## Démarrer

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Fonctionnalités

- Formulaire "Tinder" : pile de cartes swipables pour répondre aux 5 questions
- Carte résultat en **Pass VIP** avec code-barres, date, instructeur, badge populaire
- Mini-player **Spotify** adapté au niveau d'énergie
- Bouton **WhatsApp** "Chauffer mes potes 🔥"
- **Téléchargement PNG** du Pass VIP
- **Dark Mode** persistant
- Spinner de chargement (1s) avant résultat
- Gestion du cas "aucune activité trouvée"
- Bouton "**Surprends-moi 🎲**"
- **Favoris** persistants (localStorage) + panel latéral
- **Mock Auth** avec modale (pseudo + mot de passe, `vq_user` localStorage)
- **Notes 5 étoiles** + commentaires persistants par activité
- **Radar "personnes dans le coin"** avec fake chat
- Carrousel des activités populaires
- Activités avec instructeur affiché sur la carte
- 58 activités (38 d'origine + 20 nouvelles), isolées dans `src/data.js`
