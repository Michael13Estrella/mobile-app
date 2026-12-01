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

import { useAppTheme } from "../../hooks/useAppTheme";
import { AppText } from "./AppText";

type SheetSectionTitleProps = Readonly<{
  text: string;
}>;

/**
 * A section's title inside a picker drawer (e.g. "Most recent").
 *
 * @example <SheetSectionTitle text={t("payBill.billerPicker.recent")} />
 */
export function SheetSectionTitle({ text }: SheetSectionTitleProps) {
  const { colors } = useAppTheme();

  return (
    <AppText
      typographyType="title1"
      weight="bold"
      color={colors.textPrimary}
      accessibilityRole="header"
    >
      {text}
    </AppText>
  );
}
