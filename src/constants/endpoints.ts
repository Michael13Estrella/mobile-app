/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-06-16
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

export const ENDPOINTS = {
  // Auth
  AUTH_EXCHANGE: "/api/auth/exchange",
  AUTH_OTP_VERIFY: "/api/auth/otp/verify",
  AUTH_OTP_RESEND: "/api/auth/otp/resend",
  AUTH_REFRESH: "/api/auth/refresh",
  AUTH_REGISTER: "/api/auth/register",
  REMITTER_GUID: (kcId: string) => `/api/auth/remitter-guid/${kcId}`,

  // User Registration
  REGISTER_CHECK_EMAIL: "/api/auth/check-email",
  REGISTER_CHECK_EMAIL_RESEND: "/api/auth/check-email/resend",
  REGISTER_VERIFY_EMAIL: "/api/auth/verify-email",
  REGISTER_SUBMIT: "/api/auth/register",

  // Device
  DEVICE_ENROLL: (remitterGuid: string) => `/api/device/${remitterGuid}/enroll`,
  DEVICE_LANGUAGE: "/api/device/language",

  // Biometric
  BIOMETRIC_CHALLENGE: "/api/biometric/challenge",
  BIOMETRIC_REFRESH: "/api/biometric/refresh",
  BIOMETRIC_REVOKE: "/api/biometric/revoke",
  BIOMETRIC_ENROLL: (remitterGuid: string) =>
    `/api/biometric/${remitterGuid}/enroll`,

  // Remitter
  REMITTER_DASHBOARD_STATS: (remitterGuid: string) =>
    `/api/remitters/${remitterGuid}/dashboard-stats`,
  REMITTER_OTP_CURRENT_EMAIL: (remitterGuid: string) =>
    `/api/remitters/${remitterGuid}/otp-current-email`,
  REMITTER_RESEND_OTP_CURRENT_EMAIL: (remitterGuid: string) =>
    `/api/remitters/${remitterGuid}/resend-otp-current-email`,
  REMITTER_VERIFY_OTP_CURRENT_EMAIL: (remitterGuid: string) =>
    `/api/remitters/${remitterGuid}/verify-otp-current-email`,

  // Beneficiary
  MANAGE_BENEFICIARIES: (remitterGuid: string) =>
    `/api/remitters/${remitterGuid}/manage-beneficiaries`,
  BENEFICIARY_PAYOUTS: (remitterGuid: string, beneficiaryGuid: string) =>
    `/api/remitters/${remitterGuid}/beneficiaries/${beneficiaryGuid}/payouts`,
  CREATE_BENEFICIARY: (remitterGuid: string) =>
    `/api/remitters/${remitterGuid}/beneficiaries`,
  DELETE_BENEFICIARY: (remitterGuid: string, beneficiaryGuid: string) =>
    `/api/remitters/${remitterGuid}/beneficiaries/${beneficiaryGuid}`,
  ADD_PAYOUT: (remitterGuid: string, beneficiaryGuid: string) =>
    `/api/remitters/${remitterGuid}/beneficiaries/${beneficiaryGuid}/payout`,
  DELETE_PAYOUT: (
    remitterGuid: string,
    beneficiaryGuid: string,
    payoutId: number,
  ) =>
    `/api/remitters/${remitterGuid}/beneficiaries/${beneficiaryGuid}/payout/${payoutId}`,

  // Biller
  MANAGE_BILLERS: (remitterGuid: string) =>
    `/api/remitters/${remitterGuid}/manage-billers`,
  RECENT_BILLERS: (remitterGuid: string) =>
    `/api/remitters/${remitterGuid}/recent-billers`,

  // Remittance
  SEND_MONEY: (remitterGuid: string) =>
    `/api/remittances/${remitterGuid}/send-money`,
  SEND_MONEY_ENCRYPT: (remitterGuid: string) =>
    `/api/remittances/${remitterGuid}/send-money-enc`,

  // Notification
  NOTIFICATION_REGISTER: (remitterGuid: string) =>
    `/api/notifications/${remitterGuid}/register-push-notification`,
  NOTIFICATION_UNREGISTER: (remitterGuid: string) =>
    `/api/notifications/${remitterGuid}/unregister-push-notification`,

  // Reference data
  REFERENCE_MASTER: {
    profession: "/api/reference-master/profession",
    visaStatus: "/api/reference-master/visa-status",
    primaryId: "/api/reference-master/primary-id",
    advertising: "/api/reference-master/advertising",
    relationWithBene: "/api/reference-master/relation-with-bene",
    sourceFund: "/api/reference-master/source-fund",
    purpose: "/api/reference-master/purpose",
  },
  REFERENCE_NATIONALITY: "/api/reference-master/nationality",
  REFERENCE_POSTAL: (postalCode: string) =>
    `/api/reference-master/postal/${postalCode}`,
  REFERENCE_PHILIPPINE_CITY_PROV: "/api/reference-master/philippine-city-prov",
  REFERENCE_PHILIPPINE_TOWN_AREA: (cityProvCode: string) =>
    `/api/reference-master/philippine-town-area/${cityProvCode}`,
  REFERENCE_OTHER_BANKS: "/api/reference-master/other-banks",
  REFERENCE_BILLERS: "/api/reference-master/billers",
  REFERENCE_CHARGES: "/api/reference-master/charges",

  EXCHANGE_RATES_CACHED: "/api/reference-master/exrates-cache",
  EXCHANGE_RATES_LIVE: "/api/reference-master/exrates-non-cache",

  // Debug
  DEBUG_RESET: "/api/debug/reset",
} as const;

export type ReferenceDataKey = keyof typeof ENDPOINTS.REFERENCE_MASTER;
