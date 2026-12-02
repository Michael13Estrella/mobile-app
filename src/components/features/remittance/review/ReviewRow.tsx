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

import { ReactNode } from "react";
import { useAppTheme } from "../../../../hooks/useAppTheme";
import { StyleSheet, View } from "react-native";
import { Spacing } from "../../../../constants/spacing";
import { AppText } from "../../../common/AppText";
import { BrandCountryFlag } from "../../../icons";
import { CURRENCY_COUNTRY } from "../../../../constants/currency";

const FLAG_SIZE = 16;

type ReviewRowProps = Readonly<{
  label: string;
  children: ReactNode;
}>;

/**
 * A Review row, "LABEL      value": the label in grey capitals, the value
 * (and anything under it) in the right column, left-aligned.
 *
 * @example <ReviewRow label={t("sendMoney.review.sourceFund")}><AppText …>{sourceFund}</AppText></ReviewRow>
 */
export function ReviewRow({ label, children }: ReviewRowProps) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.row}>
      <AppText
        typographyType="overline1"
        weight="bold"
        color={colors.textSecondary}
        style={styles.label}
      >
        {label}
      </AppText>
      <View style={styles.value}>{children}</View>
    </View>
  );
}

type ReviewFlagValueProps = Readonly<{
  currency: string;
  text: string;
}>;

/**
 * A Review row's value with the currency's flag before it ("JPY 520,000").
 *
 * @example <ReviewFlagValue currency="JPY" text={formatMoney(amount, "JPY")} />
 */
export function ReviewFlagValue({ currency, text }: ReviewFlagValueProps) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.flagValue}>
      <BrandCountryFlag
        code={CURRENCY_COUNTRY[currency] ?? ""}
        size={FLAG_SIZE}
        shape="circle"
      />
      <AppText typographyType="body2" color={colors.textPrimary}>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.s3,
  },
  // Uppercase by style
  label: {
    flex: 1,
    textTransform: "uppercase",
  },
  value: {
    flex: 1,
    gap: Spacing.s2,
  },
  flagValue: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.s3,
  },
});
