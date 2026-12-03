# CEGLOV — site officiel

Site institutionnel de la Chapelle Évangélique Gloire et Victoire, développé avec Next.js 16.4, React 19.3, TypeScript 7, Tailwind CSS v4.3 et Zustand 5.

## Prérequis

- Node.js 20.9 ou supérieur (recommandé : dernière version LTS compatible)
- npm

## Installation

```bash
npm install
npm run dev
```

Ouvrir ensuite http://localhost:3000.

## Vérifications

```bash
npm run typecheck
npm run lint
npm run build
```

## Structure

- `src/app/` : App Router Next.js et styles globaux
- `src/components/` : composants partagés et interface
- `src/sections/` : sections de la page d'accueil
- `src/locales/` : dictionnaires français, anglais et russe
- `src/store/` : store Zustand de langue
- `public/images/` : images de la page d'accueil
- `public/ceglov-logo.png` : logo CEGLOV

La préférence de langue est stockée dans le navigateur. Le site ne nécessite pas de backend. Les adresses précises, coordonnées et photos officielles restent à fournir par l'église.
