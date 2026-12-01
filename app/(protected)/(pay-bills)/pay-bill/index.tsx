/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-11-17
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { router, useLocalSearchParams } from "expo-router";
import { PayBillForm } from "../../../../src/components/features/biller/PayBillForm";
import { useAppDispatch } from "../../../../src/store";
import { PayBillSubmission } from "../../../../src/schemas/biller/payBillForm";
import { setPayBillForm } from "../../../../src/store/slices/payBillSlice";
import { needsCompanyDetails } from "../../../../src/utils/remittance/quote";
import { ROUTES } from "../../../../src/constants/routes";

// Pay Bills: which biller to pay, from what funds, and how much. Opened
// from the tab (nothing picked) or from Biller Information (that biller picked
// passed as the beneficiaryGuid param)
export default function PayBillScreen() {
  const { beneficiaryGuid } = useLocalSearchParams<{
    beneficiaryGuid?: string;
  }>();

  const dispatch = useAppDispatch();

  // Saves the draft, then Additional Details (from COMPANY_DETAILS_MIN_AMOUNT)
  // or straight to Review
  const handleSubmit = (submission: PayBillSubmission) => {
    dispatch(setPayBillForm(submission));
    router.push(
      needsCompanyDetails(submission.form.amount)
        ? ROUTES.PAY_BILL_COMPANY_DETAILS
        : ROUTES.PAY_BILL_REVIEW,
    );
  };

  return (
    <PayBillForm
      initialBeneficiaryGuid={beneficiaryGuid}
      onSubmit={handleSubmit}
    />
  );
}
