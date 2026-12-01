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

import { BILLS_PAYMENT_PURPOSE_OTHERS } from "../../constants/biller";
import { PURPOSE_OTHERS_CODE } from "../../constants/remittance";
import { EnrolledBiller, ExchangeRate } from "../../types";
import {
  EMPTY_SEND_MONEY_FORM,
  SendMoneyFormInput,
  SendMoneyFormValues,
} from "../remittance/sendMoneySchema";

// A new Pay Bills form. It's the Send Money form (same request, same
// rules), with the purpose fixed: a bill payment is always "Others: Bills
// Payment", so the screen has no purpose field. The biller sets
// beneficiaryGuid and payoutId
export const EMPTY_PAY_BILL_FORM: SendMoneyFormInput = {
  ...EMPTY_SEND_MONEY_FORM,
  purposeCode: PURPOSE_OTHERS_CODE,
  purposeOthers: BILLS_PAYMENT_PURPOSE_OTHERS,
};

// What the Pay Bills form hands over on Next
export type PayBillSubmission = Readonly<{
  form: SendMoneyFormValues;
  // The picked biller (Review shows its name and numbers)
  biller: EnrolledBiller;
  // The rate the form showed at Next (null for JPY -> JPY), so Review can
  // tell when it changed
  quotedRate: ExchangeRate | null;
}>;
