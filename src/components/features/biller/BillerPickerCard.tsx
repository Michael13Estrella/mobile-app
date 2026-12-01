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

import { Pressable, StyleSheet, View } from "react-native";
import { useAppTheme } from "../../../hooks/useAppTheme";
import { resolveShadows } from "../../../theme/shadows";
import { EnrolledBiller } from "../../../types";
import { AppCard } from "../../common/AppCard";
import { Spacing } from "../../../constants/spacing";
import { BeneficiaryAvatar } from "../beneficiary/BeneficiaryAvatar";
import { BillerIcon } from "./BillerIcon";
import { AppText } from "../../common/AppText";
import { getEnrolledBillerNumber } from "../../../utils/biller/enrolledBillers";

type BillerPickerCardProps = Readonly<{
  biller: EnrolledBiller;
  onPress: () => void;
}>;

/**
 * A biller in the "Select biller" drawer: its icon, its name and its number
 * (a card's last digits only).
 *
 * @example <BillerPickerCard biller={biller} onPress={() => onSelect(biller)} />
 */
export function BillerPickerCard({ biller, onPress }: BillerPickerCardProps) {
  const { colors } = useAppTheme();
  const shadows = resolveShadows(colors);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={biller.bpSubscriberName}
    >
      <AppCard
        variant="elevated"
        style={{ ...styles.card, boxShadow: shadows.neutral02Bottom }}
      >
        <BeneficiaryAvatar>
          <BillerIcon biller={biller} />
        </BeneficiaryAvatar>

        <View style={styles.texts}>
          <AppText
            typographyType="body2"
            weight="semibold"
            color={colors.textPrimary}
            numberOfLines={1}
          >
            {biller.bpSubscriberName}
          </AppText>
          <AppText
            typographyType="body4"
            color={colors.textSecondary}
            numberOfLines={1}
          >
            {getEnrolledBillerNumber(biller)}
          </AppText>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.s5,
    borderRadius: Spacing.s4,
  },
  texts: {
    flex: 1,
    gap: Spacing.s2,
  },
});
