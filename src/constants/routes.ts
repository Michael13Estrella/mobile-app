/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-10-21
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { Href } from "expo-router";
import { BeneficiaryCategory } from "../types";
import { BeneficiaryPayoutType, PAYOUT_TYPE } from "./payout";
import { BeneficiaryReviewResult } from "./beneficiary";

// Every screen path in one place, with the full group path, matching the
// folders in app/. Keys are prefixed with their group.
// Dynamic routes are functions that take their params.
export const ROUTES = {
  // Auth
  AUTH_WELCOME: "/(auth)/welcome",
  AUTH_OTP: "/(auth)/otp",
  AUTH_SETTINGS: "/(auth)/settings",

  // Registration
  REGISTER_LOGIN_INFO: "/(auth)/(register)/login-info",
  REGISTER_VERIFY_EMAIL: "/(auth)/(register)/verify-email",
  REGISTER_BASIC_INFO: "/(auth)/(register)/basic-info",
  REGISTER_EMPLOYMENT_INFO: "/(auth)/(register)/employment-info",
  REGISTER_CONTACT_INFO: "/(auth)/(register)/contact-info",
  REGISTER_IDENTITY_INFO: "/(auth)/(register)/identity-info",
  REGISTER_CONFIRM: "/(auth)/(register)/confirm",

  // Onboarding
  ONBOARDING_SECURE_PROMPT: "/(protected)/(onboarding)/secure-prompt",
  ONBOARDING_SET_PASSCODE: "/(protected)/(onboarding)/set-passcode",
  ONBOARDING_BIOMETRIC: "/(protected)/(onboarding)/biometric",
  ONBOARDING_SUBMITTED: "/(protected)/(onboarding)/submitted",

  // Tabs
  HOME: "/(protected)/(tabs)/home",

  // Beneficiaries
  MANAGE_BENEFICIARIES: "/(protected)/(beneficiaries)/manage-beneficiaries",
  BENEFICIARY_DETAILS: (beneficiaryGuid: string) => ({
    pathname: "/(protected)/(beneficiaries)/beneficiary/[beneficiaryGuid]",
    params: { beneficiaryGuid },
  }),
  BENEFICIARY_REVIEW_RESULTS: (
    beneficiaryGuid: string,
    result: BeneficiaryReviewResult,
  ) => ({
    pathname:
      "/(protected)/(beneficiaries)/beneficiary-review-result/[beneficiaryGuid]",
    params: { beneficiaryGuid, result },
  }),
  ADD_BENEFICIARY: (category: BeneficiaryCategory) => ({
    pathname: "/(protected)/(beneficiaries)/add-beneficiary/[category]",
    params: { category },
  }),
  ADD_BENEFICIARY_CONFIRM:
    "/(protected)/(beneficiaries)/add-beneficiary/confirm",
  ADD_BENEFICIARY_SUBMITTED:
    "/(protected)/(beneficiaries)/add-beneficiary/submitted",

  // Payout method (shared: Add Beneficiary and a saved beneficiary's
  // "Add payout method")
  ADD_PAYOUT_SELECT_METHOD: "/(protected)/(beneficiaries)/add-payout",
  // A saved beneficiary's "Add payout method": the same screens, saving to them
  ADD_PAYOUT_FOR_BENEFICIARY: (
    beneficiaryGuid: string,
    hasCashPickup: boolean,
  ) => ({
    pathname: "/(protected)/(beneficiaries)/add-payout",
    params: { beneficiaryGuid, hasCashPickup: String(hasCashPickup) },
  }),
  ADD_PAYOUT_METROBANK_ACCOUNT:
    "/(protected)/(beneficiaries)/add-payout/metrobank-account",
  ADD_PAYOUT_OTHER_BANK: "/(protected)/(beneficiaries)/add-payout/other-bank",
  ADD_PAYOUT_CASH_PICKUP: "/(protected)/(beneficiaries)/add-payout/cash-pickup",

  // Send Money
  SEND_MONEY: "/(protected)/(send-money)/send",
  // From a beneficiary's screen: the same form, that beneficiary picked
  SEND_MONEY_TO_BENEFICIARY: (beneficiaryGuid: string) => ({
    pathname: "/(protected)/(send-money)/send",
    params: { beneficiaryGuid },
  }),
  // Remittances from COMPANY_DETAILS_MIN_AMOUNT: the remitter's company
  SEND_MONEY_COMPANY_DETAILS: "/(protected)/(send-money)/send/company-details",
  SEND_MONEY_REVIEW: "/(protected)/(send-money)/send/review",
  SEND_MONEY_VERIFY: "/(protected)/(send-money)/send/verify",
  // After a successful send:  Transaction Details
  SEND_MONEY_FOR_PROCESSING: "/(protected)/(send-money)/send/for-processing",

  // Pay Bills
  ADD_BILLER: "/(protected)/(pay-bills)/add-biller",
  ADD_BILLER_SUBMITTED: "/(protected)/(pay-bills)/add-biller/submitted",
  // The Pay Bills tab, when the remitter has billers
  ENROLLED_BILLERS: "/(protected)/(pay-bills)/enrolled-billers",
  BILLER_DETAILS: (beneficiaryGuid: string) => ({
    pathname: "/(protected)/(pay-bills)/biller/[beneficiaryGuid]",
    params: { beneficiaryGuid },
  }),
  // Pay Bills: the payment form, from the tab (nothing picked)
  PAY_BILL: "/(protected)/(pay-bills)/pay-bill",
  // From Biller Information: the same form, that biller picked
  PAY_BILL_TO_BILLER: (beneficiaryGuid: string) => ({
    pathname: "/(protected)/(pay-bills)/pay-bill",
    params: { beneficiaryGuid },
  }),
  // From 500k JPY: the company details, between the form and Review
  PAY_BILL_COMPANY_DETAILS: "/(protected)/(pay-bills)/pay-bill/company-details",
  PAY_BILL_REVIEW: "/(protected)/(pay-bills)/pay-bill/review",
  PAY_BILL_VERIFY: "/(protected)/(pay-bills)/pay-bill/verify",
  PAY_BILL_FOR_PROCESSING: "/(protected)/(pay-bills)/pay-bill/for-processing",

  // Settings | The More tab
  PROFILE_SETTINGS: "/(protected)/(settings)/profile-settings",

  // Development
  PREVIEW: "/preview",
} as const satisfies Record<string, Href | ((...params: never[]) => Href)>;

// The screen of each payout type, opened from the payout method picker and
// from Confirm's "Edit"
export const ADD_PAYOUT_ROUTES = {
  [PAYOUT_TYPE.METROBANK_ACCOUNT]: ROUTES.ADD_PAYOUT_METROBANK_ACCOUNT,
  [PAYOUT_TYPE.OTHER_BANKS]: ROUTES.ADD_PAYOUT_OTHER_BANK,
  [PAYOUT_TYPE.CASH_PICKUP]: ROUTES.ADD_PAYOUT_CASH_PICKUP,
} as const satisfies Record<BeneficiaryPayoutType, Href>;
