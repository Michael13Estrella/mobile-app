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

import { WALLET_CURRENCY } from "../../../../constants/currency";
import { useAppTheme } from "../../../../hooks/useAppTheme";
import { useFormatMoney } from "../../../../hooks/useFormatMoney";
import { useFormatRate } from "../../../../hooks/useFormatRate";
import { useTranslation } from "../../../../hooks/useTranslation";
import { ExchangeRate } from "../../../../types";
import { RemittanceQuote } from "../../../../utils/remittance/quote";
import { AppDivider } from "../../../common/AppDivider";
import { AppText } from "../../../common/AppText";
import { ReviewFlagValue, ReviewRow } from "./ReviewRow";

type ReviewAmountsProps = Readonly<{
  // The typed amount (JPY)
  amount: number;
  // Worked out with the live rate; null until the rates and charges load
  quote: RemittanceQuote | null;
  // The pair's live rate; null for JPY -> JPY
  pairRate: ExchangeRate | null;
  // The payout's or biller currency
  receiveCurrency: string;
  // The first and last rows' labels (e.g. "Remittance amount", "Biller receives")
  amountLabel: string;
  receivesLabel: string;
}>;

/**
 * Review's amounts: the typed amount, then (once the live rate and charges
 * are in) the rate or lifting charge, the remittance charge, the total
 * payment, and what's received.
 *
 * @example <ReviewAmounts amount={amount} quote={quote} pairRate={pairRate} receiveCurrency="PHP" amountLabel={t("payBill.review.amount")} receivesLabel={t("payBill.summary.billerReceives")} />
 */
export function ReviewAmounts({
  amount,
  quote,
  pairRate,
  receiveCurrency,
  amountLabel,
  receivesLabel,
}: ReviewAmountsProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const formatMoney = useFormatMoney();
  const formatRate = useFormatRate();

  return (
    <>
      <ReviewRow label={amountLabel}>
        <ReviewFlagValue
          currency={WALLET_CURRENCY}
          text={formatMoney(amount, WALLET_CURRENCY)}
        />
      </ReviewRow>

      {quote && (
        <>
          {pairRate && (
            <ReviewRow label={t("sendMoney.summary.exchangeRate")}>
              <AppText typographyType="body2" color={colors.textPrimary}>
                {formatRate(pairRate)}
              </AppText>
            </ReviewRow>
          )}
          {quote.liftingFee !== null && (
            <ReviewRow label={t("sendMoney.summary.liftingCharge")}>
              <AppText typographyType="body2" color={colors.textPrimary}>
                {formatMoney(quote.liftingFee, WALLET_CURRENCY)}
              </AppText>
            </ReviewRow>
          )}
          <ReviewRow label={t("sendMoney.summary.remittanceCharge")}>
            <AppText typographyType="body2" color={colors.textPrimary}>
              {formatMoney(quote.charge, WALLET_CURRENCY)}
            </AppText>
          </ReviewRow>

          <ReviewRow label={t("sendMoney.summary.totalPayment")}>
            <ReviewFlagValue
              currency={WALLET_CURRENCY}
              text={formatMoney(quote.totalPayment, WALLET_CURRENCY)}
            />
          </ReviewRow>

          <AppDivider />

          <ReviewRow label={receivesLabel}>
            <ReviewFlagValue
              currency={receiveCurrency}
              text={formatMoney(quote.receiveAmount, receiveCurrency)}
            />
          </ReviewRow>
        </>
      )}
    </>
  );
}
