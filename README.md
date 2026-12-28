# Company search
Search 600 made-up companies by name, former name or company number, with spelling tolerance and state and status filters.

## Run
Open `index.html` in any browser. It holds the code and data, so no server is needed.

After changing anything in `src/` or `companies.csv`, run `npm run build`. Tests: `npm test`.

## Deploy (GitHub Pages)
Push these files to a public repository, then Settings → Pages → Deploy from a branch → main, / (root).

## How it works
`build.js` packs `src/` and `companies.csv` into `index.html`. In the browser: `parseCSV` → `search` (score each company) → filters → result cards.

Ranking, best first: exact company number; name exactly as typed; same name ignoring punctuation and legal endings; starts with; all words present; typos. A former-name match ranks slightly below the same match on a current name. Ties put Active companies first.

## Decisions
- No framework or build step: one page and 600 rows do not need them.
- Own matching code instead of Fuse.js, so the ranking rules are explicit and explainable.
- Many names repeat, so each result shows number, state, date, capital, status and former name.
- Search and filters are kept in the URL so a result can be shared.

## Limits
Search runs in the browser. For millions of companies it would need a server-side search index. Heavy misspellings of very short words are not matched.
