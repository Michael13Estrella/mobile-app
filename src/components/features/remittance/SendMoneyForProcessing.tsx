/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-11-12
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { useAppTheme } from "../../../hooks/useAppTheme";
import { StyleSheet } from "react-native";
import { AppText } from "../../common/AppText";
import { SendMoneyFormValues } from "../../../schemas/remittance/sendMoneySchema";
import { BeneficiaryPayout, BeneficiarySummary } from "../../../types";
import { CompanyDetailsFormValues } from "../../../schemas/remittance/companyDetailsSchema";
import { SendMoneyConfirmation } from "../../../store/slices/sendMoneySlice";
import { useTranslation } from "../../../hooks/useTranslation";
import { useSendMoneyReasons } from "../../../hooks/useSendMoneyReasons";
import {
  formatMetrobankAccountNo,
  getPayoutBankName,
  getPayoutCurrency,
} from "../../../utils/beneficiary/payout";
import { PAYOUT_TYPE } from "../../../constants/payout";
import { getBeneficiaryTitle } from "../../../utils/beneficiary/beneficiary";
import { parseAmountInput } from "../../../utils/remittance/amountInput";
import { WALLET_CURRENCY } from "../../../constants/currency";
import { ForProcessingLayout } from "./forProcessing/ForProcessingLayout";
import { ForProcessingCard } from "./forProcessing/ForProcessingCard";
import {
  ForProcessingRow,
  ForProcessingValue,
} from "./forProcessing/ForProcessingRow";
import { ForProcessingCompanyDetails } from "./forProcessing/ForProcessingCompanyDetails";
import { ForProcessingCharges } from "./forProcessing/ForProcessingCharges";
import { ForProcessingDateTime } from "./forProcessing/ForProcessingDateTime";

type SendMoneyForProcessingProps = Readonly<{
  form: SendMoneyFormValues;
  beneficiary: BeneficiarySummary;
  payout: BeneficiaryPayout;
  // Only for remittance that needed them
  companyDetails: CompanyDetailsFormValues | null;
  // What was sent (Review's confirmed amounts and rate)
  confirmation: SendMoneyConfirmation;
  // When the send succeeded (ISO)
  sentAt: string;
  // "Go to dashboard"
  onDone: () => void;
}>;

/**
 * Send Money's "Transaction Details", after a successful send: the
 * remittance is being processed, and what was sent.
 *
 * @example <SendMoneyForProcessing form={form} beneficiary={beneficiary} payout={payout} companyDetails={null} confirmation={confirmation} sentAt={sentAt} onDone={goToDashboard} />
 */
export function SendMoneyForProcessing({
  form,
  beneficiary,
  payout,
  companyDetails,
  confirmation,
  sentAt,
  onDone,
}: SendMoneyForProcessingProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const { sourceFund, purpose } = useSendMoneyReasons(form);

  const isMetrobank = payout.payoutType === PAYOUT_TYPE.METROBANK_ACCOUNT;
  const isCashPickup = payout.payoutType === PAYOUT_TYPE.CASH_PICKUP;

  return (
    <ForProcessingLayout
      title={t("sendMoney.forProcessing.title")}
      message={t("sendMoney.forProcessing.message")}
      onDone={onDone}
    >
      <ForProcessingCard
        // The payout (bank, beneficiary, account)
        details={
          <>
            <AppText
              typographyType="title2"
              weight="bold"
              color={colors.textPrimary}
              style={styles.uppercase}
            >
              {getPayoutBankName(payout)}
            </AppText>
            <AppText
              typographyType="body3"
              weight="semibold"
              color={colors.textSecondary}
            >
              {getBeneficiaryTitle(beneficiary)}
            </AppText>
            {/* Cash pick-up: no account */}
            {!isCashPickup && (
              <AppText
                typographyType="body4"
                weight="semibold"
                color={colors.textSecondary}
              >
                {isMetrobank
                  ? formatMetrobankAccountNo(payout.accountNo)
                  : payout.accountNo}
              </AppText>
            )}
          </>
        }
        receiveAmount={confirmation.quote.receiveAmount}
        receiveCurrency={getPayoutCurrency(payout)}
        sendAmount={parseAmountInput(form.amount)}
      >
        <ForProcessingRow label={t("sendMoney.review.from")}>
          <ForProcessingValue
            text={t("sendMoney.review.wallet", { currency: WALLET_CURRENCY })}
          />
        </ForProcessingRow>
        <ForProcessingRow label={t("sendMoney.review.sourceFund")}>
          <ForProcessingValue text={sourceFund} />
        </ForProcessingRow>
        <ForProcessingRow label={t("sendMoney.review.purpose")}>
          <ForProcessingValue text={purpose} />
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

const styles = StyleSheet.create({
  uppercase: {
    textTransform: "uppercase",
  },
});
