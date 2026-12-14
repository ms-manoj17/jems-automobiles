# JEMS AUTOMOBILES — Frontend (Phase 4 foundation)

React + Vite + Tailwind CSS + React Router + Axios + React Hook Form.

## Run
```bash
cd frontend
npm install
cp .env.example .env     # optional
npm run dev              # http://localhost:5173
npm run build            # production build into dist/
```

## Preview the customer or admin layouts (development only)
Set `VITE_DEV_PREVIEW_ROLE` in `.env` to `customer`, `technician`, `employee` or `admin`, then restart `npm run dev`.
This is only a local layout preview. It is ignored in production builds and is not real security.

## What exists in Phase 4
Layouts (public, customer, admin), the full route map from Phase 2 with placeholder pages, route guards, the Axios client, and Tailwind design tokens from Phase 3. Real pages come in Phases 5-7.
