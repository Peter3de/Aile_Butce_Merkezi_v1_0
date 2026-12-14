# Family Budget Centre (Aile Bütçe Merkezi)

A household budgeting tool for Türkiye, Turkish first (English available). Your numbers stay in your own browser.

## Three levels (the "View" box at the top)
- **Budget (Bütçe):** monthly income, monthly spending, what is left over, savings rate, and where the money goes.
- **Savings & interest (Birikim ve faiz):** adds term deposits: interest after stopaj, real return against inflation, how much of your spending the interest covers, how many months your savings last, the renewal date reminder, and a month-by-month projection (with and without a partner's income).
- **Everything (Her şey):** also shows the technical fields (interest day-count basis and so on).

## First visit
A short "Quick setup" asks for monthly income, monthly spending and, optionally, savings and the deposit rate. The app opens at the right level.

## Notes
- Enter deposit rates as the bank quotes them (gross). The app deducts stopaj, set automatically from the deposit term (17.5% up to 180 days, 15% up to 365 days, 10% beyond, as at December 2026). Check your bank's actual figure.
- Enter incomes as net take-home.
- Insurance (kasko, home, DASK) is entered as an annual premium and spread over 12 months.
- Back up your numbers from Settings (Download backup). Cloud sync is optional and needs the same storage settings as the retirement edition.
- This is a personal planning tool, not financial, tax or legal advice.

## For the site owner
- Deploy as its own GitHub repository / Vercel project (it has its own address and its own data).
- Wording is in `lang-tr.js` (one line per phrase). Edition settings are in `edition.js`.
- Tests: `node tests/family.test.js` (needs `npm i playwright`) and `node tests/api.test.js`.
- Built from the same code as the Retirement Control Centre, so the calculations are the ones checked in that app's audit.
