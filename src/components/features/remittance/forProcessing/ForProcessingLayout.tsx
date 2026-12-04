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

import { StyleSheet, View } from "react-native";
import { Spacing } from "../../../../constants/spacing";
import { ReactNode } from "react";
import { useAppTheme } from "../../../../hooks/useAppTheme";
import { useTranslation } from "../../../../hooks/useTranslation";
import { AppScreen } from "../../../common/AppScreen";
import { StatusIcon } from "../../../common/StatusIcon";
import { AppHeader } from "../../../common/AppHeader";
import { AppButton } from "../../../common/AppButton";
import { AppText } from "../../../common/AppText";

type ForProcessingLayoutProps = Readonly<{
  // e.g. "Remittance for processing"
  title: string;
  // What happens next (push notification and email)
  message: string;
  // "Go to dashboard"
  onDone: () => void;
  // The transaction's card
  children: ReactNode;
}>;

/**
 * The "Transaction Details" page after a successful send or payment: the
 * pending status, its message, the card, and "Go to dashboard". No back
 * arrow: the transaction is already sent.
 *
 * @example <ForProcessingLayout title={t("payBill.forProcessing.title")} message={t("payBill.forProcessing.message")} onDone={goToDashboard}>{card}</ForProcessingLayout>
 */
export function ForProcessingLayout({
  title,
  message,
  onDone,
  children,
}: ForProcessingLayoutProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  return (
    <AppScreen
      gradient
      contentGap={Spacing.s7}
      header={<AppHeader title={t("sendMoney.forProcessing.headerTitle")} />}
      footer={
        <AppButton
          label={t("common.goToDashboard")}
          variant="gradient"
          onPress={onDone}
        />
      }
    >
      <View style={styles.status}>
        <StatusIcon status="pending" />
        <AppText
          typographyType="h4"
          color={colors.textPrimary}
          style={styles.centered}
        >
          {title}
        </AppText>
        <AppText
          typographyType="body2"
          color={colors.textPrimary}
          style={styles.centered}
        >
          {message}
        </AppText>
      </View>

      {children}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  status: {
    alignItems: "center",
    gap: Spacing.s4,
  },
  centered: {
    textAlign: "center",
  },
});
