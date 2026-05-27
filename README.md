# Respire Info

![Node.js](https://img.shields.io/badge/node-%3E%3D22.12.0-brightgreen)
![Astro](https://img.shields.io/badge/astro-6.3.8-ff5d01)
![Tailwind CSS](https://img.shields.io/badge/tailwind-4.3.0-38bdf8)

Plateforme d'information pour les professionnels de santé sur les troubles orofaciaux myofonctionnels (TOM).

Site créé dans le cadre d'un mémoire de fin d'études en orthophonie — Université de Strasbourg.

---

## Stack technique

| Outil | Usage |
|---|---|
| [Astro 6](https://astro.build) | Framework SSG |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling |
| [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/) | Génération sitemap XML |

---

## Structure du projet

```
src/
├── layouts/
│   ├── Layout.astro          # Layout principal
│   └── SubpageLayout.astro   # Layout pages internes
├── styles/
│   └── global.css            # Tailwind v4 + styles globaux
├── components/
│   ├── Nav.astro             # Navigation transparente avec blur
│   ├── Footer.astro          # Footer avec liens
│   └── Breadcrumb.astro      # Fil d'Ariane
└── pages/
    ├── index.astro           # Page d'accueil
    ├── a-propos.astro
    ├── contact.astro
    ├── respiration/          # 4 pages
    ├── depistage/            # 4 pages
    ├── parcours-de-soins/    # 3 pages
    └── outils-pratiques/     # 3 pages
public/
├── files/                    # 24 ressources téléchargeables (PDFs, images)
├── fonts/                    # Inter & Barlow (WOFF2)
├── images/                   # Logo, illustrations, produits
└── .htaccess                 # Config Apache (HTTPS, cache, compression)
```

---

## Installation

```bash
pnpm install
```

## Développement

```bash
pnpm dev
```

Le site est accessible sur `http://localhost:4321`.

## Build

```bash
pnpm build
```

Le site statique est généré dans `dist/` (17 pages HTML).

## Preview du build

```bash
pnpm preview
```

---

## Déploiement

Le projet est déployé via **Coolify** en mode site statique.

Le build génère un site statique dans `dist/` prêt à être servi par Apache ou Nginx.

---

## Contenu

### 4 sections principales

1. **Respiration** — Le système respiratoire, rôles du nez, respiration buccale
2. **Dépistage** — Examen clinique, anamnèse, examens complémentaires
3. **Parcours de soins** — Principes de prise en soins, rôle des professionnels
4. **Outils pratiques** — Pistes rééducatives, ressources à télécharger

### Ressources

- **24 fichiers téléchargeables** (affiches, fiches pratiques, guides, outils)
- **10 images produits** (pistes rééducatives)
- **2 fonts auto-hébergées** (Inter, Barlow)

---

## Design

- **Navigation transparente** avec effet blur (bleu foncé `#05212C`)
- **Textes blancs** avec hover vert menthe (`#19C585`)
- **Responsive** (mobile, tablette, desktop)
- **Accessibilité WCAG AA/AAA**

---

## Crédits

**Création & Contenu** : Mérédith, Orthophoniste  
**Développement** : [Nihad Zatric](https://nihad.fr)

© 2022 Respire Info — Tous droits réservés
