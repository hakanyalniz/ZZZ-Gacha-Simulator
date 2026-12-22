import type { CurrencyCounterProps } from "./CurrencyCounter.types";

/**
 * Accepts an integer currencyCount, along with a currency type, an action and an action amount.
 * Returns the result.
 * This function is used to display and edit the currency displayed.
 */
export function CurrencyCounter({
  currencyCount,
  currencyType,
  currencyAction,
  actionAmount = 0,
}: CurrencyCounterProps) {
  switch (currencyAction) {
    case "add":
      return currencyCount + actionAmount;
    case "subtract":
      return currencyCount - actionAmount;
    default:
      return currencyCount;
  }
}

/**
 * Later on, to keep things properly separated:
 * ├── features/
│   └── currency/
│       ├── currency.service.ts Adds, subtracts, and calculates currency
│       ├── currency.storage.ts Reads and writes localStorage
│       ├── currency.types.ts Shared currency types
│       └── index.ts
 */
