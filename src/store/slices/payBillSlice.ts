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

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CompanyDetailsFormValues } from "../../schemas/remittance/companyDetailsSchema";
import { SendMoneyFormValues } from "../../schemas/remittance/sendMoneySchema";
import { EnrolledBiller, ExchangeRate } from "../../types";
import { PayBillSubmission } from "../../schemas/biller/payBillForm";
import { needsCompanyDetails } from "../../utils/remittance/quote";
import { logout } from "./authSlice";

// The Pay Bills flow between its screens (form -> Additional Details ->
// Review). Memory only (never persisted): it holds personal data
interface PayBillState {
  // The form, kept from its "Next"; null before
  form: SendMoneyFormValues | null;
  // The picked biller, for Review (the form only has its ids); null before
  biller: EnrolledBiller | null;
  // The rate the form showed at Next; null before, or for JPY -> JPY
  quotedRate: ExchangeRate | null;
  // Additional Details, kept from its "Next"; null before, or when the
  // amount doesn't need them
  companyDetails: CompanyDetailsFormValues | null;
}

const initialState: PayBillState = {
  form: null,
  biller: null,
  quotedRate: null,
  companyDetails: null,
};

const payBillSlice = createSlice({
  name: "payBill",
  initialState,
  reducers: {
    setPayBillForm: (state, action: PayloadAction<PayBillSubmission>) => {
      state.form = action.payload.form;
      state.biller = action.payload.biller;
      state.quotedRate = action.payload.quotedRate;
      // Kept for a payment that still needs them (the user came back and
      // changed something else); dropped once the amount is under the limit,
      // so they're never sent without being asked for
      if (!needsCompanyDetails(action.payload.form.amount)) {
        state.companyDetails = null;
      }
    },

    setPayBillCompanyDetails: (
      state,
      action: PayloadAction<CompanyDetailsFormValues>,
    ) => {
      state.companyDetails = action.payload;
    },

    // After paying, or when the user leaves the flow
    clearPayBill: () => initialState,
  },
  // A signed-out user's data must not carry over the next login
  extraReducers: (builder) => {
    builder.addCase(logout, () => initialState);
  },
});

export const { setPayBillForm, setPayBillCompanyDetails, clearPayBill } =
  payBillSlice.actions;
export default payBillSlice.reducer;
