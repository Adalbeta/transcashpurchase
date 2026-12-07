# Transcashpurchase — React

This is the React migration of the existing Transcashpurchase interface. It keeps the original pages, English and French copy, CSS cascade, SVG backgrounds, responsive layout, and browser interactions. The original project files remain in the parent directory.

## Run locally

Requires Node.js and npm. From this directory:

```sh
npm install
npm run dev
```

Vite serves the application locally and falls back to the React entry point for the existing routes (`/`, `/acheter`, `/verification`, `/remboursement`, `/contact`). To create a static production build, run `npm run build`; the output is written to `dist/`.

Language selection is retained in browser `localStorage` using the existing `voucher-language` key. No database, backend, or additional application storage is used.
