/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-12-02
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { WALLET_CURRENCY } from "../constants/currency";
import { ExchangeRate } from "../types";
import { parseAmountInput } from "../utils/remittance/amountInput";
import { findPairRate } from "../utils/remittance/exchangeRate";
import { getRemittanceQuote } from "../utils/remittance/quote";
import { useCharges } from "./useCharges";
import { RATE_SOURCE, useExchangeRates } from "./useExchangeRates";

/**
 * Review's amounts, worked out again with the live rate (the one that will
 * actually be used), and whether that rate differs from the form's.
 *
 * @param amountInput - The form's amount, as typed
 * @param receiveCurrency - The payout's or biller's currency
 * @param quotedRate - The rate the form showed (null for JPY -> JPY)
 * @returns The amount, the quote (null until loaded), the live pair rate
 *    (null for JPY -> JPY) and whether it changed
 * @example const { amount, quote, pairRate, hasRateChanged } = useReviewQuote(form.amount, "PHP", quotedRate);
 */
export function useReviewQuote(
  amountInput: string,
  receiveCurrency: string,
  quotedRate: ExchangeRate | null,
) {
  const { rates } = useExchangeRates(RATE_SOURCE.LIVE);
  const { charges } = useCharges();

  const amount = parseAmountInput(amountInput);
  const quote = getRemittanceQuote(amount, receiveCurrency, rates, charges);
  const pairRate =
    findPairRate(rates, WALLET_CURRENCY, receiveCurrency) ?? null;
  // The live rate isn't the one the form showed: the amounts already use
  // the new one, and Review's alert says so
  const hasRateChanged =
    !!quotedRate && !!pairRate && pairRate.rate !== quotedRate.rate;

  return { amount, quote, pairRate, hasRateChanged };
}
