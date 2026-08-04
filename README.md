# PocketWise

PocketWise is a modern, cross-platform personal finance application for tracking income, expenses, budgets, savings goals, accounts, and recurring bills. It is built with React Native, Expo, and TypeScript and runs on Android, iOS, and the web.

## Features

- Financial dashboard with monthly summaries
- Income and expense tracking
- Searchable and filterable transaction history
- Automatic account balance updates
- Transaction deletion with balance reversal
- Category budgets and spending progress
- Overspending and budget-limit warnings
- Savings goals with quick contributions
- Multiple accounts and net-worth calculation
- Recurring bill overview
- BDT, USD, EUR, and GBP currency formatting
- Persistent offline storage
- Demo-data reset
- Responsive Android, iOS, and web experience

## Tech Stack

- React Native
- Expo
- Expo Router
- TypeScript
- AsyncStorage
- React Native Safe Area Context
- Expo Linear Gradient
- Expo Vector Icons

## Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/)
- npm
- [Expo Go](https://expo.dev/go) on a mobile device, or an Android/iOS emulator

### Installation

Clone the repository and install its dependencies:

```bash
git clone https://github.com/YOUR_USERNAME/pocketwise-personal-finance-app.git
cd pocketwise-personal-finance-app
npm install
```

Replace `YOUR_USERNAME` with your GitHub username.

### Run the Application

Start the Expo development server:

```bash
npm run dev
```

Scan the displayed QR code with Expo Go, or launch a specific platform:

```bash
npm run android
npm run ios
npm run web
```

> Running the iOS simulator requires macOS and Xcode.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Expo development server |
| `npm start` | Start the Expo development server |
| `npm run android` | Open the application on Android |
| `npm run ios` | Open the application on iOS |
| `npm run web` | Open the web version |
| `npm run lint` | Check the code with ESLint |

## Project Structure

```text
src/
|-- app/          # Expo Router screens and navigation
|-- components/   # Reusable interface components
|-- constants/    # Theme colors and category metadata
|-- context/      # Finance state and persistence logic
|-- data/         # Initial demonstration data
`-- types/        # TypeScript data models
```

## Data Storage

PocketWise currently follows a local-first approach. Financial data is stored on the user's device with AsyncStorage, so the main features work without an account or an internet connection.

Do not use the current version as the only storage location for critical financial records. Device data can be lost when application data is cleared or the application is removed.

## Roadmap

- User authentication
- MongoDB cloud synchronization
- Encrypted backups and data export
- Receipt and document uploads
- Recurring transaction automation
- Notifications and bill reminders
- Charts and advanced financial reports
- Shared household budgets
- Biometric application lock

## Contributing

Contributions, bug reports, and feature suggestions are welcome. Open an issue before making a large change so the proposed implementation can be discussed.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch to your fork.
5. Open a pull request.

## License

This project is licensed under the terms provided in the [LICENSE](LICENSE) file.
