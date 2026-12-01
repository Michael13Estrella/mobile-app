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
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FORM_VALIDATION_MODE } from "../../../constants/form";
import {
  EMPTY_PAY_BILL_FORM,
  PayBillSubmission,
} from "../../../schemas/biller/payBillForm";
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
import { EnrolledBiller } from "../../../types";
import { useRecentBillers } from "../../../hooks/useRecentBillers";
import { isReceiveCurrency } from "../../../utils/remittance/receiveCurrencies";
import { BillerSelect } from "./BillerSelect";
import { ROUTES } from "../../../constants/routes";
import { BillerReadOnlyDetails } from "./BillerReadOnlyDetails";
import { RATE_SOURCE, useExchangeRates } from "../../../hooks/useExchangeRates";
import { KeyboardAwareScrollViewRef } from "react-native-keyboard-controller";
import { RemittanceBreakdown } from "../remittance/RemittanceBreakdown";
import { findPairRate } from "../../../utils/remittance/exchangeRate";
import { WALLET_CURRENCY } from "../../../constants/currency";

// A stable empty list while loading (a new [] each render would redo the
// drawer's sorting every time)
const NO_BILLERS: readonly EnrolledBiller[] = [];

type PayBillFormProps = Readonly<{
  // Preselects this biller (opened from Biller Information)
  initialBeneficiaryGuid?: string;
  onSubmit: (submission: PayBillSubmission) => void;
}>;

/**
 * The Pay Bills form: the biller, the source of funds and the amount, then
 * Next (to Review). The purpose is always bills payment, so it has none.
 *
 * @example <PayBillForm initialBeneficiaryGuid={beneficiaryGuid} onSubmit={handleSubmit} />
 */
export function PayBillForm({
  initialBeneficiaryGuid,
  onSubmit,
}: PayBillFormProps) {
  const { t, locale } = useTranslation();

  // The amount rules depend on the picked biller and loaded data; the
  // schema reads the latest ones each time it validates
  const amountRulesRef = useRef(UNKNOWN_AMOUNT_RULES);
  const schema = useMemo(
    () => buildSendMoneySchema(t, () => amountRulesRef.current),
    [t],
  );

  const {
    control,
    handleSubmit,
    setValue,
    clearErrors,
    getValues,
    trigger,
    formState: { isValid },
  } = useForm<SendMoneyFormInput, unknown, SendMoneyFormValues>({
    resolver: zodResolver(schema),
    ...FORM_VALIDATION_MODE,
    defaultValues: {
      ...EMPTY_PAY_BILL_FORM,
      beneficiaryGuid:
        initialBeneficiaryGuid ?? EMPTY_PAY_BILL_FORM.beneficiaryGuid,
    },
  });

  // Every enrolled biller, most recently paid first (reloaded when back from "Manage")
  const { billers: loadedBillers } = useRecentBillers();
  const billers = loadedBillers ?? NO_BILLERS;

  const beneficiaryGuid = useWatch({ control, name: "beneficiaryGuid" });
  const selectedBiller = billers.find(
    (biller) => biller.beneficiaryGuid === beneficiaryGuid,
  );

  // A preselected biller that isn't enrolled anymore (e.g. deleted since)
  // would be a value the user can't see: start over with nothing picked
  useEffect(() => {
    if (!loadedBillers) return;
    const guid = getValues("beneficiaryGuid");
    if (
      !guid ||
      loadedBillers.some((biller) => biller.beneficiaryGuid === guid)
    )
      return;

    setValue("beneficiaryGuid", EMPTY_PAY_BILL_FORM.beneficiaryGuid);
  }, [loadedBillers, getValues, setValue]);

  // A biller has one payout (its bills payment): it follows the picked biller
  const billerPayoutId =
    selectedBiller?.payoutId ?? EMPTY_PAY_BILL_FORM.payoutId;
  useEffect(() => {
    if (getValues("payoutId") === billerPayoutId) return;
    setValue("payoutId", billerPayoutId, { shouldValidate: true });
  }, [billerPayoutId, getValues, setValue]);

  // Reference master list (cached after the first load)
  const { items: sourceFunds } = useReferenceData("sourceFund");

  const { charges } = useCharges();
  // Real-time rates: this is an actual payment
  const { rates } = useExchangeRates(RATE_SOURCE.LIVE);

  // Scrolls the breakdown into view when it appears
  const scrollRef = useRef<KeyboardAwareScrollViewRef>(null);

  // The picked biller's currency is what it receives (it sets the minimum)
  const billerCurrency = selectedBiller?.currency;
  const receiveCurrency =
    billerCurrency && isReceiveCurrency(billerCurrency) ? billerCurrency : null;

  const amountRules = useRemittanceAmountRules(receiveCurrency, charges);

  // A valid form always has a biller picked (the schema requires it); the
  // check only narrows the type
  const submit = (form: SendMoneyFormValues) => {
    if (!selectedBiller) return;
    onSubmit({
      form,
      biller: selectedBiller,
      // The rate the breakdown just showed
      quotedRate:
        findPairRate(rates, WALLET_CURRENCY, selectedBiller.currency) ?? null,
    });
  };

  // New rules (the charges loaded, a biller picked) re-check a typed amount
  useEffect(() => {
    amountRulesRef.current = amountRules;
    if (getValues("amount")) void trigger("amount");
  }, [amountRules, getValues, trigger]);

  return (
    <AppScreen
      gradient
      scrollRef={scrollRef}
      header={
        <AppHeader
          title={t("payBill.headerTitle")}
          onBack={() => router.back()}
        />
      }
      footer={
        <AppButton
          label={t("common.next")}
          variant="gradient"
          disabled={!isValid}
          onPress={handleSubmit(submit)}
        />
      }
    >
      <FieldsContainer>
        {/* Biller: the enrolled billers picker (recent, then the others) */}
        <BillerSelect
          control={control}
          name="beneficiaryGuid"
          label={t("billerFields.biller.label")}
          placeholder={t("billerFields.biller.placeholder")}
          billers={billers}
          onManage={() => router.push(ROUTES.ENROLLED_BILLERS)}
        />

        {/* The picked biller's saved details, read-only */}
        {selectedBiller && <BillerReadOnlyDetails biller={selectedBiller} />}

        <AppDivider />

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

        {/* The breakdown, once the amount is valid and a biller is picked */}
        <RemittanceBreakdown
          control={control}
          receiveCurrency={receiveCurrency}
          rates={rates}
          charges={charges}
          receivesLabel={t("payBill.summary.billerReceives")}
          // It's the end of the form: show all of it once it's laid out
          onShown={() => scrollRef.current?.scrollToEnd({ animated: true })}
        />
      </FieldsContainer>
    </AppScreen>
  );
}
