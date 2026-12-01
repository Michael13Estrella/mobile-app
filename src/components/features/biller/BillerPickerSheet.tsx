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

import { useEffect, useMemo, useState } from "react";
import { Spacing } from "../../../constants/spacing";
import { useAppTheme } from "../../../hooks/useAppTheme";
import { useTranslation } from "../../../hooks/useTranslation";
import { EnrolledBiller } from "../../../types";
import {
  getEnrolledBillerNumber,
  matchesEnrolledBillerSearch,
  sortBillersByName,
  splitPickerBillers,
} from "../../../utils/biller/enrolledBillers";
import { AppBottomSheet } from "../../common/AppBottomSheet";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { AppText } from "../../common/AppText";
import { AppSearchInput } from "../../form/AppSearchInput";
import { SheetSectionTitle } from "../../common/SheetSectionTitle";
import { AppTextButton } from "../../common/AppTextButton";
import { BeneficiaryAvatarItem } from "../beneficiary/BeneficiaryAvatarItem";
import { BillerIcon } from "./BillerIcon";
import { BillerPickerCard } from "./BillerPickerCard";

// The sheet's side padding (AppBottomSheet's), cancelled around the list so
// the cards' shadows aren't cut off at its edges
const SHEET_SIDE_PADDING = Spacing.s7;

type BillerPickerSheetProps = Readonly<{
  visible: boolean;
  // Every enrolled biller, most recently paid first
  billers: readonly EnrolledBiller[];
  onSelect: (biller: EnrolledBiller) => void;
  // "Manage": the enrolled billers list
  onManage: () => void;
  onClose: () => void;
}>;

/**
 * The "Select biller" drawer: a search, the most recent billers as avatars
 * (with "Manage"), then the other ones as cards (A-Z). While searching, one
 * list of matches across all of them.
 *
 * @example <BillerPickerSheet visible={isOpen} billers={billers} onSelect={select} onManage={openEnrolledBillers} onClose={close} />
 */
export function BillerPickerSheet({
  visible,
  billers,
  onSelect,
  onManage,
  onClose,
}: BillerPickerSheetProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const [query, setQuery] = useState("");

  // Every opening starts with the two sections, not the last search
  useEffect(() => {
    if (visible) setQuery("");
  }, [visible]);

  const { recent, others } = useMemo(
    () => splitPickerBillers(billers),
    [billers],
  );

  const isSearching = query.trim().length > 0;

  const matches = useMemo(
    () =>
      sortBillersByName(
        billers.filter((biller) => matchesEnrolledBillerSearch(biller, query)),
      ),
    [billers, query],
  );

  const cards = isSearching ? matches : others;
  const showRecent = !isSearching && recent.length > 0;
  const emptyKey = isSearching
    ? "enrolledBillers.noResults"
    : "enrolledBillers.empty";

  return (
    <AppBottomSheet visible={visible} onClose={onClose}>
      {/* Header */}
      <View style={styles.row}>
        <AppText typographyType="h4" weight="bold" color={colors.textPrimary}>
          {t("payBill.billerPicker.title")}
        </AppText>
        <Pressable
          onPress={onClose}
          hitSlop={Spacing.s3}
          accessibilityRole="button"
        >
          <AppText
            typographyType="button1"
            weight="bold"
            color={colors.textBrandPrimary}
          >
            {t("common.cancel")}
          </AppText>
        </Pressable>
      </View>

      <AppSearchInput
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        persistentScrollbar
      >
        {/* Recent billers: avatars, with "Manage" */}
        {showRecent && (
          <View style={styles.section}>
            <View style={styles.row}>
              <SheetSectionTitle text={t("payBill.billerPicker.recent")} />
              <AppTextButton
                label={t("payBill.billerPicker.manage")}
                onPress={onManage}
              />
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recentList}
            >
              {recent.map((biller) => (
                <BeneficiaryAvatarItem
                  key={biller.beneficiaryGuid}
                  label={biller.bpSubscriberName}
                  description={getEnrolledBillerNumber(biller)}
                  onPress={() => onSelect(biller)}
                >
                  <BillerIcon biller={biller} />
                </BeneficiaryAvatarItem>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Other billers, ot the search matches: cards */}
        {cards.length > 0 && (
          <View style={styles.section}>
            {!isSearching && (
              <SheetSectionTitle text={t("payBill.billerPicker.others")} />
            )}
            {cards.map((biller) => (
              <BillerPickerCard
                key={biller.beneficiaryGuid}
                biller={biller}
                onPress={() => onSelect(biller)}
              />
            ))}
          </View>
        )}

        {cards.length === 0 && !showRecent && (
          <AppText
            typographyType="body2"
            color={colors.textTertiary}
            style={styles.emptyText}
          >
            {t(emptyKey)}
          </AppText>
        )}
      </ScrollView>
    </AppBottomSheet>
  );
}

const styles = StyleSheet.create({
  // A title on the left, an action on the right
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  search: {
    marginVertical: Spacing.s5,
  },
  // Shrinks to the sheet's maximum height, then scrolls
  scroll: {
    flexShrink: 1,
    marginHorizontal: -SHEET_SIDE_PADDING,
  },
  content: {
    paddingHorizontal: SHEET_SIDE_PADDING,
    paddingBottom: Spacing.s3,
    gap: Spacing.s6,
  },
  section: {
    gap: Spacing.s4,
  },
  recentList: {
    gap: Spacing.s4,
  },
  emptyText: {
    textAlign: "center",
  },
});
