# Camps de Vacances Talos

Site vitrine React + Vite pour `Camps de Vacances Talos`, avec interface bilingue `FR / EN`, design responsive et formulaire de pre-inscription relie a Formspree.

## Lancer le projet

```powershell
npm install
npm run dev
```

Ensuite, ouvrir `http://localhost:5173/`.

## Build production

```powershell
npm run build
```

Le site compile dans le dossier `dist/`.

## Formulaire Formspree

Le projet utilise la librairie React officielle `@formspree/react`, qui correspond le mieux a cette stack `React + Vite`.

Le formulaire est deja branche sur le form ID `mrerrzek`, correspondant a l'endpoint :

```text
https://formspree.io/f/mrerrzek
```

Les soumissions du formulaire de pre-inscription seront envoyees a Formspree, puis transmises a l'adresse email configuree dans votre compte Formspree.

## Fichiers utiles

- `src/components/ContactSection.jsx` : logique du formulaire Formspree
- `src/locales/fr/translation.json` : textes francais
- `src/locales/en/translation.json` : textes anglais
