# CartMath — Black Friday Deal Finder

[![Entering the make.fun Black Friday deal finder bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Live rank](https://make.fun/badge/black-friday-deal-finder-01/CryptoBei/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Live reward](https://make.fun/badge/black-friday-deal-finder-01/CryptoBei/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static Black Friday / Cyber Monday deal finder. Every price in `app/data.js`
was read on 2026-11-27 from the store's own page or a deals source that names
the store; each card shows the sale price, the usual price printed beside it,
the computed discount, a plain-language signal on whether the cut is a real
low, the check time, the source, and a link to the store.

Features: product search, category / store / minimum-discount filters,
deal-signal chips (New low / Strong / Routine), sorting by deal score,
discount, saving or price, a same-product two-store comparison, and a
shortlist with running totals. The site is plain HTML/CSS/JS under `app/` and
works with no network requests; store and source links are the only external
references.

Build: `node main.ts` copies `app/` and `screenshots/` to the output
directory and writes `dossier.json` with the kit's dossier builder.

MIT licensed.
