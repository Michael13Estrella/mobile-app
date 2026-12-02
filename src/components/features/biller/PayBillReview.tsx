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

import { router } from "expo-router";
import { useAppTheme } from "../../../hooks/useAppTheme";
import { useFormatRate } from "../../../hooks/useFormatRate";
import { useReviewQuote } from "../../../hooks/useReviewQuote";
import { useSendMoneyReasons } from "../../../hooks/useSendMoneyReasons";
import { useTranslation } from "../../../hooks/useTranslation";
import { CompanyDetailsFormValues } from "../../../schemas/remittance/companyDetailsSchema";
import { SendMoneyFormValues } from "../../../schemas/remittance/sendMoneySchema";
import { SendMoneyConfirmationInput } from "../../../store/slices/sendMoneySlice";
import { EnrolledBiller, ExchangeRate } from "../../../types";
import { AppHeader } from "../../common/AppHeader";
import { AppScreen } from "../../common/AppScreen";
import { AppButton } from "../../common/AppButton";
import { StyleSheet, View } from "react-native";
import { Spacing } from "../../../constants/spacing";
import { AppText } from "../../common/AppText";
import { AppAlert } from "../../common/AppAlert";
import { ReviewWalletRow } from "../remittance/review/ReviewWalletRow";
import { AppDivider } from "../../common/AppDivider";
import { ReviewRow } from "../remittance/review/ReviewRow";
import {
  getEnrolledBillerNumber,
  isCreditCardEnrolledBiller,
} from "../../../utils/biller/enrolledBillers";
import { formatInternationalPhoneNumber } from "../../../utils/format/phone";
import { ReviewCompanyDetails } from "../remittance/review/ReviewCompanyDetails";
import { ReviewAmounts } from "../remittance/review/ReviewAmounts";

type PayBillReviewProps = Readonly<{
  form: SendMoneyFormValues;
  biller: EnrolledBiller;
  // The rate the form showed (null for JPY -> JPY)
  quotedRate: ExchangeRate | null;
  // Only for payments that need them
  companyDetails: CompanyDetailsFormValues | null;
  // The wallet's available balance (JPY); null when unknown
  walletBalance: number | null;
  // With the quote and rate just shown (the live rate)
  onConfirm: (confirmation: SendMoneyConfirmationInput) => void;
}>;

/**
 * Pay Bills' "All Good?": the biller, the source of funds and the amounts
 * worked out again with the live rate, before the remitter confirms.
 *
 * @example <PayBillReview form={form} biller={biller} quotedRate={rate} companyDetails={null} walletBalance={650_000} onConfirm={confirm} />
 */
export function PayBillReview({
  form,
  biller,
  quotedRate,
  companyDetails,
  walletBalance,
  onConfirm,
}: PayBillReviewProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const formatRate = useFormatRate();
  const { sourceFund } = useSendMoneyReasons(form);

  // Worked out again with the live rate (the one that will actually be used)
  const { amount, quote, pairRate, hasRateChanged } = useReviewQuote(
    form.amount,
    biller.currency,
    quotedRate,
  );

  return (
    <AppScreen
      gradient
      header={
        <AppHeader
          title={t("payBill.headerTitle")}
          onBack={() => router.back()}
        />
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
          message={t("payBill.review.rateChanged", {
            rate: formatRate(pairRate),
          })}
        />
      )}

      <View style={styles.rows}>
        {/* From: the wallet and its balance */}
        <ReviewWalletRow walletBalance={walletBalance} />

        <AppDivider />

        {/* The biller and its saved numbers (a card's last digits only) */}
        <ReviewRow label={t("billerDetails.biller")}>
          <AppText typographyType="body2" color={colors.textPrimary}>
            {biller.bpSubscriberName}
          </AppText>
        </ReviewRow>
        <ReviewRow
          label={
            isCreditCardEnrolledBiller(biller)
              ? t("billerDetails.creditCardNo")
              : t("billerDetails.subscriberNo")
          }
        >
          <AppText typographyType="body2" color={colors.textPrimary}>
            {getEnrolledBillerNumber(biller)}
          </AppText>
        </ReviewRow>
        {!!biller.bpDocuRefNo && (
          <ReviewRow label={t("billerDetails.docRefNo")}>
            <AppText typographyType="body2" color={colors.textPrimary}>
              {biller.bpDocuRefNo}
            </AppText>
          </ReviewRow>
        )}
        {!!biller.bpTelNo && (
          <ReviewRow label={t("billerDetails.telNo")}>
            <AppText typographyType="body2" color={colors.textPrimary}>
              {formatInternationalPhoneNumber(biller.bpTelNo)}
            </AppText>
          </ReviewRow>
        )}

        <AppDivider />

        <ReviewRow label={t("sendMoney.review.sourceFund")}>
          <AppText typographyType="body2" color={colors.textPrimary}>
            {sourceFund}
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
          receiveCurrency={biller.currency}
          amountLabel={t("payBill.review.amount")}
          receivesLabel={t("payBill.summary.billerReceives")}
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
});
