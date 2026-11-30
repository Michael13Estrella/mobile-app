/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-11-30
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { useMemo } from "react";
import { ReceiveCurrency, WALLET_CURRENCY } from "../constants/currency";
import { SendMoneyAmountRules } from "../schemas/remittance/sendMoneySchema";
import { useAppSelector } from "../store";
import { ChargeTier } from "../types";
import { useFormatMoney } from "./useFormatMoney";
import { REMITTANCE_MINIMUMS } from "../constants/remittance";
import { getRemittancePayment } from "../utils/remittance/quote";

/**
 * What a remittance's JPY amount is checked against (Send Money, Pay
 * Bills): the receive currency's minimum, the wallet's balance, and the
 * total with its charge.
 *
 * @param receiveCurrency - What the beneficiary or biller receives; null
 *   before it's known (no minimum yet)
 * @param charges - The charge tiers (useCharges)
 * @returns The rules, for the schema's amount check
 * @example const amountRules = useRemittanceAmountRules(receiveCurrency, charges);
 */
export function useRemittanceAmountRules(
  receiveCurrency: ReceiveCurrency | null,
  charges: readonly ChargeTier[],
): SendMoneyAmountRules {
  const formatMoney = useFormatMoney();
  // Saved by the dashboard's last load (Home)
  const wallet = useAppSelector((s) => s.dashboard.wallet);

  return useMemo(
    () => ({
      minimum: receiveCurrency
        ? REMITTANCE_MINIMUMS[receiveCurrency].send
        : null,
      balance: wallet?.currentBalance ?? null,
      totalPaymentOf: (amount) =>
        getRemittancePayment(amount, charges)?.totalPayment ?? null,
      formatYen: (amount) => formatMoney(amount, WALLET_CURRENCY),
    }),
    [receiveCurrency, wallet, charges, formatMoney],
  );
}
