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

import { ReactNode } from "react";
import { useAppTheme } from "../../../../hooks/useAppTheme";
import { StyleSheet, View } from "react-native";
import { Spacing } from "../../../../constants/spacing";
import { AppText } from "../../../common/AppText";

type ForProcessingRowProps = Readonly<{
  label: string;
  children: ReactNode;
}>;

/**
 * A For Processing detail row: the label in grey capitals on the left, the
 * value right-aligned.
 *
 * @example <ForProcessingRow label={t("sendMoney.review.from")}><ForProcessingValue text="JPY Wallet" /></ForProcessingRow>
 */
export function ForProcessingRow({ label, children }: ForProcessingRowProps) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.row}>
      <AppText
        typographyType="overline2"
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

/**
 * A row's value text, right-aligned.
 *
 * @example <ForProcessingValue text={sourceFund} />
 */
export function ForProcessingValue({ text }: Readonly<{ text: string }>) {
  const { colors } = useAppTheme();
  return (
    <AppText
      typographyType="body3"
      color={colors.textPrimary}
      style={styles.valueText}
    >
      {text}
    </AppText>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: Spacing.s4,
  },
  label: {
    flexShrink: 0,
    textTransform: "uppercase",
  },
  value: {
    flex: 1,
    alignItems: "flex-end",
  },
  valueText: {
    textAlign: "right",
  },
});
