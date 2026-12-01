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
import { CompanyDetailsFormValues } from "../../../../src/schemas/remittance/companyDetailsSchema";
import { useAppDispatch, useAppSelector } from "../../../../src/store";
import { setPayBillCompanyDetails } from "../../../../src/store/slices/payBillSlice";
import { ROUTES } from "../../../../src/constants/routes";
import { CompanyDetailsForm } from "../../../../src/components/features/remittance/CompanyDetailsForm";

// Pay Bills' "Additional Details": asked for from COMPANY_DETAILS_MIN_AMOUNT,
// between the form and Review (Send Money's form)
export default function PayBillCompanyDetailsScreen() {
  const dispatch = useAppDispatch();
  const form = useAppSelector((s) => s.payBill.form);
  // Coming back from Review: what was entered before
  const companyDetails = useAppSelector((s) => s.payBill.companyDetails);

  // Only reachable through the Pay Bills form's Next, which sets the draft
  if (!form) return null;

  const handleSubmit = (values: CompanyDetailsFormValues) => {
    dispatch(setPayBillCompanyDetails(values));
    router.push(ROUTES.PAY_BILL_REVIEW);
  };

  return (
    <CompanyDetailsForm
      initialValues={companyDetails ?? undefined}
      onSubmit={handleSubmit}
    />
  );
}
