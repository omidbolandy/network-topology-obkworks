# obk Topology

obk Topology is a bilingual, browser-based network topology designer for planning, arranging, and sharing network diagrams. It is part of the [obkworks.tr](https://obkworks.tr) ecosystem and is available at [topology.obkworks.tr](https://topology.obkworks.tr).

## Features

- Drag-and-drop network canvas with 25 node types across 5 categories and 8 connection types
- Manual status tracking and editable node and connection properties
- Six ready-made network templates
- Undo/redo, copy/paste, delete, and keyboard shortcuts
- Automatic browser persistence using `localStorage`
- PNG and PDF export, plus JSON import and export
- Persian (fa, RTL) and English (en, LTR) interfaces
- Responsive editor, light and dark themes, and self-hosted Vazirmatn font

## Tech Stack

- Vue 3 Composition API with `<script setup>`
- Plain JavaScript (no TypeScript)
- Vite
- Pinia and Vue Router
- Vue Flow
- Tailwind CSS v3
- `vue-i18n`
- Vercel Web Analytics

## Routes

| Route | Page |
| --- | --- |
| `/` | Landing page and template previews |
| `/editor` | Network topology editor |
| `/contact` | Contact page |
| `/privacy` | Privacy policy |

Persian and English share these same URLs; the language switcher changes the interface language and writing direction.

## Local Development

Requirements: Node.js 22 or newer and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

Create and preview a production build:

```sh
npm run build
npm run preview
```

The production output is written to `dist/`.

## Deployment

The project is deployed on Vercel at [topology.obkworks.tr](https://topology.obkworks.tr).

1. Import the GitHub repository into Vercel.
2. Select the Vite framework preset.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Add `topology.obkworks.tr` as the project domain.

`vercel.json` provides SPA route fallback and baseline security headers. No environment variables are required for the app build.

## Project Status and License

obk Topology is a personal project under the obkworks.tr ecosystem. It is proprietary and is not distributed under an open-source license. No open-source license is granted by this repository.

## Project Links

- Website: [topology.obkworks.tr](https://topology.obkworks.tr)
- editor: [topology.obkworks.tr/editor](https://topology.obkworks.tr/editor)
- Main site and ecosystem: [obkworks.tr](https://obkworks.tr)

## Author and Contact

**Omid Bolandy Natag**

- Gmail: [omidbolandy@gmail.com](mailto:omidbolandy@gmail.com)
- GitHub: [github.com/omidbolandy](https://github.com/omidbolandy)
- LinkedIn: [linkedin.com/in/omid-bolandy](https://www.linkedin.com/in/omid-bolandy)
- Telegram Bot: [t.me/obkWorksBot](https://t.me/obkWorksBot)
- Main site: [obkworks.tr](https://obkworks.tr)