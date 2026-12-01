/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-12-01
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { Control, useFormState, useWatch } from "react-hook-form";
import {
  SendMoneyFormInput,
  SendMoneyFormValues,
} from "../../../schemas/remittance/sendMoneySchema";
import { ReceiveCurrency } from "../../../constants/currency";
import { ChargeTier, ExchangeRate } from "../../../types";
import { useAppTheme } from "../../../hooks/useAppTheme";
import { useTranslation } from "../../../hooks/useTranslation";
import { getRemittanceQuote } from "../../../utils/remittance/quote";
import { parseAmountInput } from "../../../utils/remittance/amountInput";
import { StyleSheet, View } from "react-native";
import { Spacing } from "../../../constants/spacing";
import { RemittanceSummaryCard } from "./RemittanceSummaryCard";
import { AppText } from "../../common/AppText";

type RemittanceBreakdownProps = Readonly<{
  control: Control<SendMoneyFormInput, unknown, SendMoneyFormValues>;
  // The picked payout's or biller's currency; nothing shown without one
  receiveCurrency: ReceiveCurrency | null;
  // The live rates and the charge tiers
  rates: readonly ExchangeRate[];
  charges: readonly ChargeTier[];
  // The last row's label (e.g. "Biller receives")
  receivesLabel: string;
  // Once it's laid out (e.g. scroll it into view: it ends the form)
  onShown?: () => void;
}>;

/**
 * The breakdown of a remittance's typed amount (Send Money, Pay Bills): the
 * summary card, then the disclaimer. Shown once the amount is valid and the
 * receive currency is known.
 *
 * @example <RemittanceBreakdown control={control} receiveCurrency={receiveCurrency} rates={rates} charges={charges} receivesLabel={t("payBill.summary.billerReceives")} onShown={scrollToEnd} />
 */
export function RemittanceBreakdown({
  control,
  receiveCurrency,
  rates,
  charges,
  receivesLabel,
  onShown,
}: RemittanceBreakdownProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  // The typed amount and its error (the field is RemittanceAmountField's)
  const amount = useWatch({ control, name: "amount" });
  const { errors } = useFormState({ control, name: "amount" });

  if (!receiveCurrency || errors.amount) return null;

  const quote = getRemittanceQuote(
    parseAmountInput(amount),
    receiveCurrency,
    rates,
    charges,
  );
  if (!quote) return null;

  return (
    <View style={styles.container} onLayout={onShown}>
      <RemittanceSummaryCard
        quote={quote}
        receiveCurrency={receiveCurrency}
        rates={rates}
        receivesLabel={receivesLabel}
      />
      <AppText typographyType="body4" color={colors.textTertiary}>
        {t("sendMoney.summary.disclaimer")}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.s5,
  },
});
