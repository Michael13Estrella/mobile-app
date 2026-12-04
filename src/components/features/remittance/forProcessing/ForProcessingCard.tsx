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

import { Image, StyleSheet, View } from "react-native";
import metrobankLogo from "../../../../../assets/logos/cash-pick-up/metrobank.png";
import { Spacing } from "../../../../constants/spacing";
import { ReactNode } from "react";
import { useAppTheme } from "../../../../hooks/useAppTheme";
import { useFormatMoney } from "../../../../hooks/useFormatMoney";
import { AppCard } from "../../../common/AppCard";
import { AppText } from "../../../common/AppText";
import { WALLET_CURRENCY } from "../../../../constants/currency";
import { AppDivider } from "../../../common/AppDivider";

type ForProcessingCardProps = Readonly<{
  // Who receives it (the payout and beneficiary, or the biller), on the left
  details: ReactNode;
  // What they receive, and in which currency
  receiveAmount: number;
  receiveCurrency: string;
  // What the remitter sent from the wallet (JPY)
  sendAmount: number;
  // The detail rows (ForProcessingRow)
  children: ReactNode;
}>;

/**
 * For Processing's card: the logo, who receives it with both amounts, a
 * divider, then the detail rows.
 *
 * @example <ForProcessingCard details={biller} receiveAmount={19_925} receiveCurrency="PHP" sendAmount={50_000}>{rows}</ForProcessingCard>
 */
export function ForProcessingCard({
  details,
  receiveAmount,
  receiveCurrency,
  sendAmount,
  children,
}: ForProcessingCardProps) {
  const { colors } = useAppTheme();
  const formatMoney = useFormatMoney();

  return (
    <AppCard variant="outlined" style={styles.card}>
      <Image source={metrobankLogo} style={styles.logo} />

      <View style={styles.summary}>
        <View style={styles.summaryColumn}>{details}</View>
        <View style={[styles.summaryColumn, styles.summaryAmounts]}>
          <AppText
            typographyType="body2"
            weight="semibold"
            color={colors.textPrimary}
          >
            {formatMoney(receiveAmount, receiveCurrency)}
          </AppText>
          <AppText
            typographyType="body3"
            weight="semibold"
            color={colors.textSecondary}
          >
            {formatMoney(sendAmount, WALLET_CURRENCY)}
          </AppText>
        </View>
      </View>

      <AppDivider />

      <View style={styles.rows}>{children}</View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingTop: Spacing.s6,
    paddingHorizontal: Spacing.s5,
    paddingBottom: Spacing.s7,
    gap: Spacing.s7,
  },
  logo: {
    alignSelf: "center",
  },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: Spacing.s4,
  },
  summaryColumn: {
    flexShrink: 1,
    gap: Spacing.s2,
  },
  summaryAmounts: {
    alignItems: "flex-end",
  },
  rows: {
    gap: Spacing.s5,
  },
});
