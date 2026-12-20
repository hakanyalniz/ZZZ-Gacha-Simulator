type CurrencyType = "monochrome" | "polychrome" | "encryptedMasterTape";

type CurrencyAction = "add" | "subtract";

export type CurrencyCounterProps = {
  currencyCount: number;
  currencyType: CurrencyType;
  currencyAction?: CurrencyAction;
  actionAmount?: number;
};
