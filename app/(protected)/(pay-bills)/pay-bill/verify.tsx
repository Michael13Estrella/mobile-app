/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-12-02
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { useState } from "react";
import { useTranslation } from "../../../../src/hooks/useTranslation";
import { useAppDispatch, useAppSelector } from "../../../../src/store";
import { sendMoneyService } from "../../../../src/services/remittance/sendMoneyService";
import { buildSendMoneyRequest } from "../../../../src/utils/remittance/sendMoneyRequest";
import { showToastOnNextScreen } from "../../../../src/store/slices/uiSlice";
import { router } from "expo-router";
import { markPayBillSent } from "../../../../src/store/slices/payBillSlice";
import { ROUTES } from "../../../../src/constants/routes";
import { CurrentEmailOtpVerification } from "../../../../src/components/features/otp/CurrentEmailOtpVerification";

// Pay Bills' "Verification": after Review's Confirm, the email OTP that
// allows the payment (sent like a remittance, to the biller)
export default function PayBillVerifyScreen() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { form, biller, companyDetails, confirmation } = useAppSelector(
    (s) => s.payBill,
  );
  const email = useAppSelector((s) => s.auth.user?.email);
  const [isSending, setIsSending] = useState(false);

  // Only reachable through Review's Confirm, after the draft is set
  if (!form || !biller || !confirmation || !email) return null;

  // The code was right: pay what Review showed
  const handleVerified = async (challenge: string) => {
    setIsSending(true);
    const result = await sendMoneyService.sendMoney(
      buildSendMoneyRequest({
        form,
        destCurrency: biller.currency,
        companyDetails,
        confirmation,
        challenge,
        subject: email,
      }),
    );
    setIsSending(false);

    if (!result.ok) {
      // Back to Review, which says why; Confirm starts a new verification
      dispatch(
        showToastOnNextScreen({
          message: result.message ?? t("errors.generic"),
          variant: "error",
        }),
      );
      router.back();
      return;
    }

    // Paid: the result page, in place of this one (no way back to the OTP)
    dispatch(markPayBillSent());
    router.replace(ROUTES.PAY_BILL_FOR_PROCESSING);
  };

  // Too many wrong codes: back to Review, which says why
  const handleLocked = () => {
    dispatch(
      showToastOnNextScreen({
        message: t("otp.errors.locked"),
        variant: "error",
      }),
    );
    router.back();
  };

  return (
    <CurrentEmailOtpVerification
      email={email}
      onVerified={handleVerified}
      onLocked={handleLocked}
      isSubmitting={isSending}
    />
  );
}
