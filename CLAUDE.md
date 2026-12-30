# react-shipment-list

Single-screen React demo: search, filter, sort and paginate 10,000 shipments.
It shows one skill only. Out of scope: login, charts, a shipment form, maps.

## Commands

- `npm run dev`: start the app
- `npm run check`: type check, lint, format check and unit tests
- `npm run build`: production build

`npm run check` and `npm run build` must pass before a task is done.

## Conventions

- Every new package needs a clear reason and approval first.
- TypeScript stays on 6.0.x until typescript-eslint supports version 7.
- Type and lint errors are fixed, not silenced with `any`, `@ts-ignore` or disable comments.
- Code, file names and comments are in English. Comments explain why, not what.
- Every text on the screen exists in both `tr` and `en`.
- Sample data is realistic, but never uses real people's data.
