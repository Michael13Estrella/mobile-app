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
import { useEffect, useMemo, useRef } from "react";
import {
  buildSendMoneySchema,
  SendMoneyFormInput,
  SendMoneyFormValues,
  UNKNOWN_AMOUNT_RULES,
} from "../../../schemas/remittance/sendMoneySchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FORM_VALIDATION_MODE } from "../../../constants/form";
import { EMPTY_PAY_BILL_FORM } from "../../../schemas/biller/payBillForm";
import { useReferenceData } from "../../../hooks/useReferenceData";
import { FieldsContainer } from "../../form/FieldsContainer";
import { AppSelectWithOthers } from "../../form/AppSelectWithOthers";
import { SOURCE_FUND_OTHERS_CODE } from "../../../constants/remittance";
import { FieldLimits } from "../../../constants/fieldLimits";
import { toDropdownOptions } from "../../../utils/referenceData/referenceData";
import { useCharges } from "../../../hooks/useCharges";
import { useRemittanceAmountRules } from "../../../hooks/useRemittanceAmountRules";
import { AppDivider } from "../../common/AppDivider";
import { RemittanceAmountField } from "../remittance/RemittanceAmountField";

/**
 * The Pay Bills form: the biller, the source of funds and the amount, then
 * Next (to Review). The purpose is always bills payment, so it has none.
 *
 * @example <PayBillForm />
 */
export function PayBillForm() {
  const { t, locale } = useTranslation();

  // The amount rules depend on the picked biller and loaded data; the
  // schema reads the latest ones each time it validates (step 4 sets them)
  const amountRulesRef = useRef(UNKNOWN_AMOUNT_RULES);
  const schema = useMemo(
    () => buildSendMoneySchema(t, () => amountRulesRef.current),
    [t],
  );

  const {
    control,
    setValue,
    clearErrors,
    getValues,
    trigger,
    formState: { isValid },
  } = useForm<SendMoneyFormInput, unknown, SendMoneyFormValues>({
    resolver: zodResolver(schema),
    ...FORM_VALIDATION_MODE,
    defaultValues: EMPTY_PAY_BILL_FORM,
  });

  // Reference master list (cached after the first load)
  const { items: sourceFunds } = useReferenceData("sourceFund");

  const { charges } = useCharges();

  // TODO: the picked biller's currency (EnrolledBiller.currency), once the
  // biller field is in; until then, no minimum is checked
  const amountRules = useRemittanceAmountRules(null, charges);

  // New rules (the charges loaded, a biller picked) re-check a typed amount
  useEffect(() => {
    amountRulesRef.current = amountRules;
    if (getValues("amount")) void trigger("amount");
  }, [amountRules, getValues, trigger]);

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
        // TODO: submit to Review once the biller and amount are in
        <AppButton
          label={t("common.next")}
          variant="gradient"
          disabled={!isValid}
          onPress={() => undefined}
        />
      }
    >
      <FieldsContainer>
        {/* Source of funds */}
        <AppSelectWithOthers
          control={control}
          setValue={setValue}
          clearErrors={clearErrors}
          name="sourceFundCode"
          othersName="sourceFundOthers"
          othersCode={SOURCE_FUND_OTHERS_CODE}
          label={t("sendMoneyFields.sourceFund.label")}
          placeholder={t("sendMoneyFields.sourceFund.placeholder")}
          othersPlaceholder={t("sendMoneyFields.sourceFundOthers.placeholder")}
          othersMaxLength={FieldLimits.sourceFundOthers}
          options={toDropdownOptions(sourceFunds, locale)}
        />

        <AppDivider />

        {/* Amount (JPY), with the available balance under it */}
        <RemittanceAmountField control={control} />
      </FieldsContainer>
    </AppScreen>
  );
}
