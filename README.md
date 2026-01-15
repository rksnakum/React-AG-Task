# React-AG-Task

Demo AG Grid dashboard built with Vite + React + TypeScript.

## Run
1. npm install
2. npm run dev

> Note: In this environment I temporarily removed `@vitejs/plugin-react` from `vite.config.ts` to avoid an ESM/require mismatch—React works without it but if you prefer the plugin, re-enable by using a `.mjs` config or setting `"type": "module"` in `package.json`.

## Features
- Reusable `DataGrid` component
- Employee dataset with search/export
- Pagination, sorting, filtering
