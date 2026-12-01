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
import { useAppTheme } from "../../hooks/useAppTheme";
import { FIELD_SIZE, resolveFieldColors } from "../../theme/field";
import { FieldShell } from "./FieldShell";
import { StyleSheet, View } from "react-native";
import { Spacing } from "../../constants/spacing";
import { AppText } from "../common/AppText";

type ReadOnlyFieldProps = Readonly<{
  label: string;
  value: string;
  // Before the value (e.g. a phone number's country flag)
  leading?: ReactNode;
}>;

/**
 * A value shown in a field's box (e.g. the picked biller's subscriber
 * number): the label and box of the other fields, but nothing to type.
 *
 * @example <ReadOnlyField label={t("billerFields.docRefNo.label")} value={biller.bpDocuRefNo} />
 */
export function ReadOnlyField({ label, value, leading }: ReadOnlyFieldProps) {
  const { colors } = useAppTheme();
  const fieldColors = resolveFieldColors("default", colors);

  return (
    <FieldShell label={label} hideHelperText>
      <View
        accessible
        accessibilityLabel={`${label}, ${value}`}
        style={[
          styles.box,
          {
            borderColor: fieldColors.border,
            backgroundColor: fieldColors.background,
          },
        ]}
      >
        {leading}
        <AppText
          typographyType="body2"
          color={fieldColors.text}
          numberOfLines={1}
          style={styles.value}
        >
          {value}
        </AppText>
      </View>
    </FieldShell>
  );
}

const styles = StyleSheet.create({
  // Drawn like the outlined input
  box: {
    minHeight: FIELD_SIZE.height,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.s3,
    paddingHorizontal: FIELD_SIZE.paddingHorizontal,
    borderRadius: FIELD_SIZE.borderRadius,
    borderWidth: FIELD_SIZE.borderWidth,
  },
  value: {
    flex: 1,
  },
});
