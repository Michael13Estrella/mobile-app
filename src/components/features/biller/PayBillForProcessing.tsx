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

import { WALLET_CURRENCY } from "../../../constants/currency";
import { useAppTheme } from "../../../hooks/useAppTheme";
import { useSendMoneyReasons } from "../../../hooks/useSendMoneyReasons";
import { useTranslation } from "../../../hooks/useTranslation";
import { CompanyDetailsFormValues } from "../../../schemas/remittance/companyDetailsSchema";
import { SendMoneyFormValues } from "../../../schemas/remittance/sendMoneySchema";
import { SendMoneyConfirmation } from "../../../store/slices/sendMoneySlice";
import { EnrolledBiller } from "../../../types";
import { getEnrolledBillerNumber } from "../../../utils/biller/enrolledBillers";
import { parseAmountInput } from "../../../utils/remittance/amountInput";
import { AppText } from "../../common/AppText";
import { ForProcessingCard } from "../remittance/forProcessing/ForProcessingCard";
import { ForProcessingCharges } from "../remittance/forProcessing/ForProcessingCharges";
import { ForProcessingCompanyDetails } from "../remittance/forProcessing/ForProcessingCompanyDetails";
import { ForProcessingDateTime } from "../remittance/forProcessing/ForProcessingDateTime";
import { ForProcessingLayout } from "../remittance/forProcessing/ForProcessingLayout";
import {
  ForProcessingRow,
  ForProcessingValue,
} from "../remittance/forProcessing/ForProcessingRow";

type PayBillForProcessingProps = Readonly<{
  form: SendMoneyFormValues;
  biller: EnrolledBiller;
  // Only for payments that needed them
  companyDetails: CompanyDetailsFormValues | null;
  // What was paid (Review's confirmed amounts and rate)
  confirmation: SendMoneyConfirmation;
  // When the payment succeeded (ISO)
  sentAt: string;
  // "Go to dashboard"
  onDone: () => void;
}>;

/**
 * Pay Bills' "Transaction Details", after a successful payment: the
 * payment is being processed, and what was paid.
 *
 * @example <PayBillForProcessing form={form} biller={biller} companyDetails={null} confirmation={confirmation} sentAt={sentAt} onDone={goToDashboard} />
 */
export function PayBillForProcessing({
  form,
  biller,
  companyDetails,
  confirmation,
  sentAt,
  onDone,
}: PayBillForProcessingProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const { sourceFund } = useSendMoneyReasons(form);

  return (
    <ForProcessingLayout
      title={t("payBill.forProcessing.title")}
      message={t("payBill.forProcessing.message")}
      onDone={onDone}
    >
      <ForProcessingCard
        // The biller and its number (a card's last digits only)
        details={
          <>
            <AppText
              typographyType="title2"
              weight="bold"
              color={colors.textPrimary}
            >
              {biller.bpSubscriberName}
            </AppText>
            <AppText
              typographyType="body4"
              weight="semibold"
              color={colors.textSecondary}
            >
              {getEnrolledBillerNumber(biller)}
            </AppText>
          </>
        }
        receiveAmount={confirmation.quote.receiveAmount}
        receiveCurrency={biller.currency}
        sendAmount={parseAmountInput(form.amount)}
      >
        <ForProcessingRow label={t("payBill.forProcessing.status")}>
          <ForProcessingValue text={t("payBill.forProcessing.statusValue")} />
        </ForProcessingRow>
        <ForProcessingRow label={t("sendMoney.review.from")}>
          <ForProcessingValue
            text={t("sendMoney.review.wallet", { currency: WALLET_CURRENCY })}
          />
        </ForProcessingRow>
        <ForProcessingRow label={t("sendMoney.review.sourceFund")}>
          <ForProcessingValue text={sourceFund} />
        </ForProcessingRow>

        {/* Additional Details: only when they were asked for */}
        {companyDetails && (
          <ForProcessingCompanyDetails companyDetails={companyDetails} />
        )}

        <ForProcessingCharges confirmation={confirmation} />
        <ForProcessingDateTime sentAt={sentAt} />
      </ForProcessingCard>
    </ForProcessingLayout>
  );
}
