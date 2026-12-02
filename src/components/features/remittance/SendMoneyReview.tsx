/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-11-11
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { useAppTheme } from "../../../hooks/useAppTheme";
import { StyleSheet, View } from "react-native";
import { Spacing } from "../../../constants/spacing";
import { useTranslation } from "../../../hooks/useTranslation";
import { SendMoneyFormValues } from "../../../schemas/remittance/sendMoneySchema";
import {
  BeneficiaryPayout,
  BeneficiarySummary,
  ExchangeRate,
} from "../../../types";
import { CompanyDetailsFormValues } from "../../../schemas/remittance/companyDetailsSchema";
import {
  formatMetrobankAccountNo,
  getPayoutBankName,
  getPayoutCurrency,
} from "../../../utils/beneficiary/payout";
import { PAYOUT_TYPE } from "../../../constants/payout";
import { AppScreen } from "../../common/AppScreen";
import { AppHeader } from "../../common/AppHeader";
import { router } from "expo-router";
import { AppButton } from "../../common/AppButton";
import { AppText } from "../../common/AppText";
import { AppDivider } from "../../common/AppDivider";
import { getBeneficiaryTitle } from "../../../utils/beneficiary/beneficiary";
import { useFormatRate } from "../../../hooks/useFormatRate";
import { SendMoneyConfirmationInput } from "../../../store/slices/sendMoneySlice";
import { useSendMoneyReasons } from "../../../hooks/useSendMoneyReasons";
import { AppAlert } from "../../common/AppAlert";
import { useReviewQuote } from "../../../hooks/useReviewQuote";
import { ReviewWalletRow } from "./review/ReviewWalletRow";
import { ReviewCompanyDetails } from "./review/ReviewCompanyDetails";
import { ReviewAmounts } from "./review/ReviewAmounts";
import { ReviewRow } from "./review/ReviewRow";

type SendMoneyReviewProps = Readonly<{
  form: SendMoneyFormValues;
  beneficiary: BeneficiarySummary;
  payout: BeneficiaryPayout;
  // The rate the form showed (null for JPY -> JPY)
  quotedRate: ExchangeRate | null;
  // Only for remittances that need them
  companyDetails: CompanyDetailsFormValues | null;
  // The wallet's available balance (JPY); null when unknown
  walletBalance: number | null;
  // With the quote and rate just shown (the live rate)
  onConfirm: (confirmation: SendMoneyConfirmationInput) => void;
}>;

/**
 * Send Money's "All Good?": everything entered, and the amounts worked out
 * again with the live rate, before the remitter confirms.
 *
 * @example <SendMoneyReview form={form} beneficiary={beneficiary} payout={payout} companyDetails={null} walletBalance={650_000} onConfirm={send} />
 */
export function SendMoneyReview({
  form,
  beneficiary,
  payout,
  quotedRate,
  companyDetails,
  walletBalance,
  onConfirm,
}: SendMoneyReviewProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const formatRate = useFormatRate();

  const { sourceFund, purpose } = useSendMoneyReasons(form);

  const receiveCurrency = getPayoutCurrency(payout);
  // Worked out again with the live rate (the one that will actually be used)
  const { amount, quote, pairRate, hasRateChanged } = useReviewQuote(
    form.amount,
    receiveCurrency,
    quotedRate,
  );

  const isMetrobank = payout.payoutType === PAYOUT_TYPE.METROBANK_ACCOUNT;
  const isCashPickup = payout.payoutType === PAYOUT_TYPE.CASH_PICKUP;

  return (
    <AppScreen
      gradient
      header={
        <AppHeader title={t("sendMoney.title")} onBack={() => router.back()} />
      }
      footer={
        <AppButton
          label={t("sendMoney.review.confirm")}
          variant="gradient"
          // Until the live rate and charges are in, there's nothing to confirm
          disabled={!quote}
          onPress={() => quote && onConfirm({ quote, rate: pairRate })}
        />
      }
    >
      <View style={styles.titles}>
        <AppText typographyType="h4" weight="bold" color={colors.textPrimary}>
          {t("sendMoney.review.title")}
        </AppText>
        <AppText typographyType="body2" color={colors.textSecondary}>
          {t("sendMoney.review.subtitle")}
        </AppText>
      </View>

      {hasRateChanged && pairRate && (
        <AppAlert
          variant="info"
          message={t("sendMoney.review.rateChanged", {
            rate: formatRate(pairRate),
          })}
        />
      )}

      <View style={styles.rows}>
        {/* From: the wallet and its balance */}
        <ReviewWalletRow walletBalance={walletBalance} />

        <AppDivider />

        {/* To: the beneficiary, and the bank (or "Cash pick-up") */}
        <ReviewRow label={t("sendMoney.review.to")}>
          <AppText typographyType="body2" color={colors.textPrimary}>
            {getBeneficiaryTitle(beneficiary)}
          </AppText>
          <AppText
            typographyType="body3"
            weight="semibold"
            color={colors.textTertiary}
            style={styles.uppercase}
          >
            {getPayoutBankName(payout)}
          </AppText>
        </ReviewRow>
        {/* Cash pick-up: no account */}
        {!isCashPickup && (
          <ReviewRow label={t("sendMoney.review.accountNo")}>
            <AppText typographyType="body2" color={colors.textPrimary}>
              {isMetrobank
                ? formatMetrobankAccountNo(payout.accountNo)
                : payout.accountNo}
            </AppText>
          </ReviewRow>
        )}

        <AppDivider />

        <ReviewRow label={t("sendMoney.review.sourceFund")}>
          <AppText typographyType="body2" color={colors.textPrimary}>
            {sourceFund}
          </AppText>
        </ReviewRow>
        <ReviewRow label={t("sendMoney.review.purpose")}>
          <AppText typographyType="body2" color={colors.textPrimary}>
            {purpose}
          </AppText>
        </ReviewRow>

        {/* Additional Details: only when they were asked for */}
        {companyDetails && (
          <ReviewCompanyDetails companyDetails={companyDetails} />
        )}

        <AppDivider />

        {/* The amounts, worked out with the live rate */}
        <ReviewAmounts
          amount={amount}
          quote={quote}
          pairRate={pairRate}
          receiveCurrency={receiveCurrency}
          amountLabel={t("sendMoney.review.remittanceAmount")}
          receivesLabel={t("sendMoney.summary.beneficiaryReceives")}
        />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  titles: {
    gap: Spacing.s3,
  },
  rows: {
    gap: Spacing.s3,
  },
  uppercase: {
    textTransform: "uppercase",
  },
});
