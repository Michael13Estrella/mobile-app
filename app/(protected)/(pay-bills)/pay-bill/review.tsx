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

import { router } from "expo-router";
import { useAppDispatch, useAppSelector } from "../../../../src/store";
import { setPayBillConfirmation } from "../../../../src/store/slices/payBillSlice";
import { SendMoneyConfirmationInput } from "../../../../src/store/slices/sendMoneySlice";
import { ROUTES } from "../../../../src/constants/routes";
import { PayBillReview } from "../../../../src/components/features/biller/PayBillReview";

// Pay Bills' "All Good?": after the form (or Additional Details), before the payment is sent
export default function PayBillReviewScreen() {
  const dispatch = useAppDispatch();
  const { form, biller, quotedRate, companyDetails } = useAppSelector(
    (s) => s.payBill,
  );
  const wallet = useAppSelector((s) => s.dashboard.wallet);

  // Only reachable through the Pay Bills form's Next, which sets the draft
  if (!form || !biller) return null;

  // Keeps what was shown, then the email OTP before paying
  const handleConfirm = (confirmation: SendMoneyConfirmationInput) => {
    dispatch(setPayBillConfirmation(confirmation));
    router.push(ROUTES.PAY_BILL_VERIFY);
  };

  return (
    <PayBillReview
      form={form}
      biller={biller}
      quotedRate={quotedRate}
      companyDetails={companyDetails}
      walletBalance={wallet?.currentBalance ?? null}
      onConfirm={handleConfirm}
    />
  );
}
