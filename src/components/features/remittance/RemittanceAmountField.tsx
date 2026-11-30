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

import { Control, useController } from "react-hook-form";
import {
  SendMoneyFormInput,
  SendMoneyFormValues,
} from "../../../schemas/remittance/sendMoneySchema";
import { useAppTheme } from "../../../hooks/useAppTheme";
import { useTranslation } from "../../../hooks/useTranslation";
import { useFormatMoney } from "../../../hooks/useFormatMoney";
import { useAppSelector } from "../../../store";
import { FieldGroup } from "../../form/FieldGroup";
import { AppAmountInput } from "../../form/AppAmountInput";
import {
  CURRENCY_FRACTION_DIGITS,
  WALLET_CURRENCY,
} from "../../../constants/currency";
import { AppText } from "../../common/AppText";

type RemittanceAmountFieldProps = Readonly<{
  control: Control<SendMoneyFormInput, unknown, SendMoneyFormValues>;
}>;

/**
 * The JPY amount of a remittance (Send Money, Pay Bills), with the
 * available balance under it.
 *
 * @example <RemittanceAmountField control={control} />
 */
export function RemittanceAmountField({ control }: RemittanceAmountFieldProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const formatMoney = useFormatMoney();
  // Saved by the dashboard's last load (Home)
  const wallet = useAppSelector((s) => s.dashboard.wallet);

  const {
    field,
    fieldState: { error },
  } = useController({ control, name: "amount" });

  return (
    <FieldGroup>
      <AppAmountInput
        label={t("sendMoneyFields.amount.label")}
        currency={WALLET_CURRENCY}
        value={field.value}
        onChangeValue={field.onChange}
        onBlur={field.onBlur}
        fractionDigits={CURRENCY_FRACTION_DIGITS[WALLET_CURRENCY]}
        placeholder={t("sendMoneyFields.amount.placeholder")}
        errorMessage={error?.message}
        hasFlag
      />
      {wallet && (
        <AppText typographyType="body4" color={colors.textTertiary}>
          {t("sendMoneyFields.amount.availableBalance", {
            amount: formatMoney(wallet.currentBalance, WALLET_CURRENCY),
          })}
        </AppText>
      )}
    </FieldGroup>
  );
}
