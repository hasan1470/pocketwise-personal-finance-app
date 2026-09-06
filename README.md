# PocketWise

**[Open the live demo →](https://pocketwise-personal-finance-app.vercel.app)**

A mobile-style personal finance workspace built with React Native, Expo Router and TypeScript. This portfolio demo works in a browser without signup, bank credentials or paid services.

## Try a complete workflow

1. Add an income or expense and choose an account. Decimal amounts update the account balance.
2. Open **Activity** to search and filter transactions. Deleting an entry reverses its balance change.
3. Open **Budgets → Manage budgets** to create or edit category limits.
4. Open **Goals → Manage goals** to create a savings target, then add a contribution.
5. Open **More** to manage accounts and recurring bills, record a bill payment, or export your data.

## What works

- Dashboard with current-month income, spending and budget progress
- Transaction creation, search, filters and deletion with balance reversal
- Budget, savings goal, account and recurring bill creation, editing and deletion
- Account renaming preserves transaction history
- Recurring bill payments create an expense once per month; deleting that expense clears its paid marker
- Savings contributions reject invalid amounts and overpayments
- CSV transaction export and JSON workspace export
- Persistent local storage and a confirmed demo reset
- BDT, USD, EUR and GBP display with decimal amounts

All accounts are **manually tracked**. No bank is connected and no money moves. Goal contributions track savings separately and do not transfer money between accounts. Changing currency changes the display label without converting existing amounts. The starting balances and records are fictional samples.

## Run locally

```bash
git clone https://github.com/hasan1470/pocketwise-personal-finance-app.git
cd pocketwise-personal-finance-app
npm install
npm run web
```

For native development, use `npm run android` or `npm run ios` with a compatible Expo environment. An iOS simulator requires macOS. This portfolio update is verified on the web; it is not a signed App Store or Play Store release.

## Validate and build

```bash
npm test
npx expo customize tsconfig.json
npm run typecheck
npm run lint
npm run build
```

The Expo command refreshes generated route types before TypeScript checking. The web build is exported to `dist`.

## Deploy free on Vercel

Import this repository and use **Other** as the framework preset. `vercel.json` sets `npm run build`, the `dist` output directory, and clean URLs. No environment variables are required. The app runs as static web files on Hobby.

## Storage and handoff

Records stay in AsyncStorage on the current device/browser. Export JSON to retain a readable copy of your full workspace or CSV to work with transactions in a spreadsheet. There is no cloud sync, automatic bank import, background notification service, or file import in this version. Clearing site storage removes local records.

The source is ready to customize for a client. Bank synchronization, user accounts and shared storage require an integration beyond replacing a key; this app currently makes no external finance API calls.
