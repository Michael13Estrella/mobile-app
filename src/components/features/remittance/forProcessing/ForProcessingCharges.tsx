/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-12-04
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { WALLET_CURRENCY } from "../../../../constants/currency";
import { useFormatMoney } from "../../../../hooks/useFormatMoney";
import { useFormatRate } from "../../../../hooks/useFormatRate";
import { useTranslation } from "../../../../hooks/useTranslation";
import { SendMoneyConfirmation } from "../../../../store/slices/sendMoneySlice";
import { ForProcessingRow, ForProcessingValue } from "./ForProcessingRow";

type ForProcessingChargesProps = Readonly<{
  // What was sent (Review's confirmed amounts and rate)
  confirmation: SendMoneyConfirmation;
}>;

/**
 * For Processing's rate and charges: the exchange rate (none for JPY ->
 * JPY), the lifting charge (JPY -> JPY only), the remittance charge and the
 * total payment.
 *
 * @example <ForProcessingCharges confirmation={confirmation} />
 */
export function ForProcessingCharges({
  confirmation,
}: ForProcessingChargesProps) {
  const { t } = useTranslation();
  const formatMoney = useFormatMoney();
  const formatRate = useFormatRate();
  const { quote, rate } = confirmation;

  return (
    <>
      {/* JPY -> JPY has no rate, but a lifting charge */}
      {rate && (
        <ForProcessingRow label={t("sendMoney.summary.exchangeRate")}>
          <ForProcessingValue text={formatRate(rate)} />
        </ForProcessingRow>
      )}
      {quote.liftingFee !== null && (
        <ForProcessingRow label={t("sendMoney.summary.liftingCharge")}>
          <ForProcessingValue
            text={formatMoney(quote.liftingFee, WALLET_CURRENCY)}
          />
        </ForProcessingRow>
      )}
      <ForProcessingRow label={t("sendMoney.summary.remittanceCharge")}>
        <ForProcessingValue text={formatMoney(quote.charge, WALLET_CURRENCY)} />
      </ForProcessingRow>
      <ForProcessingRow label={t("sendMoney.summary.totalPayment")}>
        <ForProcessingValue
          text={formatMoney(quote.totalPayment, WALLET_CURRENCY)}
        />
      </ForProcessingRow>
    </>
  );
}
