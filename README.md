# Tamluk Wa Ejar private website demo

Frontend-only Next.js App Router, TypeScript, Tailwind CSS, Lucide and AOS.

## Local development

Run `npm.cmd install` then `npm.cmd run dev`. Open the localhost port printed in the terminal.

`npm.cmd run typecheck` validates TypeScript. `npm.cmd run build` creates a static export in `out/`. Preview the static export with a static web server; `next start` does not serve output:export.

Four routes: Home (7 sections), About (5), Services (6), Contact (4). Independent components and compositions in src/app/pages. One Navbar and Footer, imported only in layout.

The contact form validates input locally and shows a clearly labelled demo state. No data is sent or stored. No backend, API, database, analytics or secrets. Search indexing disabled.

Hero entrance, AOS scroll reveals, exactly two additional interactive Home sections: services card lift and featured image zoom. Reduced motion supported.

See RESEARCH.md for evidence and asset sources. MASTER-SOP.txt contains your supplied SOP with this business links populated. No fake reviews, staff, projects or numbers.

No pre-existing files outside this new project modified.

Double-click START-DEMO.cmd to start this demo at http://localhost:3005. Close its terminal to stop the server.
