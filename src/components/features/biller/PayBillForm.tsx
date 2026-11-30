/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-11-30
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { router } from "expo-router";
import { useTranslation } from "../../../hooks/useTranslation";
import { AppHeader } from "../../common/AppHeader";
import { AppScreen } from "../../common/AppScreen";
import { AppButton } from "../../common/AppButton";

/**
 * The Pay Bills form: the biller, the source of funds and the amount, then
 * Next (to Review). The purpose is always bills payment, so it has none.
 *
 * @example <PayBillForm />
 */
export function PayBillForm() {
  const { t } = useTranslation();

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
        // TODO: enabled once the fields are in and valid
        <AppButton
          label={t("common.next")}
          variant="gradient"
          disabled
          onPress={() => undefined}
        />
      }
    ></AppScreen>
  );
}
