# RN Expense Tracker (React Native CLI)

A production-style expense tracker built with **React Native CLI + TypeScript + Yarn** using a layered architecture.

This app lets you:
- add expenses with title, amount, and category
- filter by category
- view total spending for active filter
- delete expenses
- keep data persisted locally (AsyncStorage)

## Tech Stack

- React Native CLI (bare project)
- TypeScript
- Yarn (classic)
- AsyncStorage for local persistence
- ESLint for code quality

## Architecture

The project is intentionally structured in layers to keep business logic separate from UI:

- `src/domain`
  - core business models and rules
  - `expense.ts`: entity types, category constants, validation, and expense factory
- `src/data`
  - data access and persistence layer
  - `expenseRepository.ts`: load and save expenses from AsyncStorage
- `src/features/expenses`
  - feature state and orchestration
  - `expenseReducer.ts`: reducer and state transitions
  - `useExpenseTracker.ts`: business-facing hook used by UI
- `src/presentation`
  - UI layer (screen + reusable components)
  - `screens/ExpenseTrackerScreen.tsx`: top-level expense UI
  - `components/*`: form, summary, list, and category chips
- `src/helpers`
  - shared UI helpers/utilities
  - `formulas.ts`: responsive helpers (`WIDTH_BASE_RATIO`, `HEIGHT_BASE_RATIO`, `WITHD_BASE_RATIO`, `FONT_SIZE`)

## Responsive Design Strategy

This project uses ratio-based scaling inspired by your PlotPick helper style:

- `WIDTH_BASE_RATIO(value)` scales values based on a design width
- `HEIGHT_BASE_RATIO(value)` scales values based on a design height
- `WITHD_BASE_RATIO(value)` is provided as compatibility alias
- `FONT_SIZE(value)` scales typography consistently

These helpers are applied across major UI components to improve rendering on different screen sizes.

## Prerequisites

Before running, complete React Native environment setup:
- [React Native CLI setup guide](https://reactnative.dev/docs/environment-setup)

Also ensure:
- Node.js installed (the generated template expects a recent version)
- Yarn available
- Android Studio (for Android)
- Xcode + CocoaPods (for iOS on macOS)

## Install and Run

From project root:

```bash
yarn install --ignore-engines
```

Start Metro:

```bash
yarn start
```

Run Android:

```bash
yarn android
```

Run iOS (macOS):

```bash
bundle install
cd ios && bundle exec pod install && cd ..
yarn ios
```

## Useful Scripts

- `yarn start` - run Metro bundler
- `yarn android` - build and run Android app
- `yarn ios` - build and run iOS app
- `yarn lint` - run ESLint
- `yarn test` - run tests

If Node engine checks block script execution in your environment, run:

```bash
YARN_IGNORE_ENGINES=1 yarn lint
```

## Core App Flow

1. App boots into `ExpenseTrackerScreen`
2. `useExpenseTracker` loads saved expenses from AsyncStorage
3. User adds an expense from form (validated in domain rules)
4. State updates via reducer actions
5. Updated list is persisted automatically
6. Summary recalculates totals based on active category filter

## Future Improvements

- monthly and weekly analytics
- charts by category
- budget targets and overspend alerts
- edit existing expense flow
- export data (CSV/PDF)

## Troubleshooting

- If iOS build fails after dependency changes, run:
  - `cd ios && bundle exec pod install`
- If Metro cache causes stale behavior:
  - restart Metro and clear cache
- If Yarn engine incompatibility appears:
  - use `--ignore-engines` or upgrade Node

## License

Private project for learning and production experimentation.
