# Page d'Inscription (Sign Up Page)

Un formulaire d'inscription moderne et sécurisé avec validation en temps réel.

## 📋 Fonctionnalités

- Validation en temps réel des champs
- Messages d'erreur en français
- Animations fluides
- Design responsive
- Validation complète des données :
  - Nom d'utilisateur
  - Email
  - Mot de passe
  - Confirmation du mot de passe

## 🔒 Règles de Validation

### Nom d'utilisateur
- Minimum 3 caractères
- Maximum 20 caractères
- Uniquement lettres, chiffres, tirets et underscores

### Email
- Format email valide (exemple@domaine.com)

### Mot de passe
- Minimum 8 caractères
- Au moins une lettre majuscule
- Au moins une lettre minuscule
- Au moins un chiffre
- Au moins un caractère spécial (@$!%*?&)

## 🛠️ Technologies Utilisées

- HTML5
- CSS3
- JavaScript

## 📁 Structure des Fichiers

```
Register Page/
│
├── signup.html      # Page d'inscription
├── style.css        # Styles et animations
├── validation.js    # Logique de validation
└── README.md        # Documentation
```

## 🚀 Installation

1. Clonez le dépôt ou téléchargez les fichiers
2. Ouvrez `signup.html` dans votre navigateur

## 💡 Utilisation

1. Remplissez le formulaire avec vos informations
2. Les erreurs s'affichent en temps réel pendant la saisie
3. Le formulaire ne peut être soumis que si tous les champs sont valides

## 🎨 Personnalisation

### Couleurs
Les principales couleurs utilisées sont définies dans les variables CSS :
- Accent : #4A90E2
- Base : white
- Texte : #2E2B41
- Input : #F3F0FF

### Messages d'erreur
Les messages d'erreur peuvent être modifiés dans le fichier `validation.js` dans l'objet `VALIDATION_RULES`.

## ✨ Animations

Le formulaire inclut plusieurs animations pour une meilleure expérience utilisateur :
- Apparition fluide des messages d'erreur
- Animation des champs lors de la validation
- Retour visuel sur le bouton d'inscription

## 🔧 Modification des Règles de Validation

Pour modifier les règles de validation, ajustez les constantes dans `validation.js` :

```javascript
const VALIDATION_RULES = {
    username: {
        minLength: 3,
        maxLength: 20,
        pattern: /^[a-zA-Z0-9_-]+$/,
        // ...
    },
    password: {
        minLength: 8,
        pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
        // ...
    }
};
```

## 📱 Responsive Design

Le formulaire s'adapte automatiquement à différentes tailles d'écran :
- Desktop : Largeur maximale de 600px
- Mobile : Pleine largeur avec marges adaptées
