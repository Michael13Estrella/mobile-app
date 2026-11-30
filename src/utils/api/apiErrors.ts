/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-08-27
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

// metaData holds "Key: value" pairs, separated by commas
// (e.g. "RemainingAttempts: 4")
const META_PAIR_SEPARATOR = ",";
const META_KEY_VALUE_SEPARATOR = ":";

// The errors as one list, whichever shape the server used
const toErrorItems = (errors?: unknown): unknown[] => {
  if (errors === null || typeof errors !== "object") return [];
  return Array.isArray(errors) ? errors : Object.values(errors).flat();
};

// The metaData text of an error object, if it has one
const metaDataOf = (item: unknown): string | undefined =>
  item !== null &&
  typeof item === "object" &&
  "metaData" in item &&
  typeof item.metaData === "string"
    ? item.metaData
    : undefined;

// The value of one key in a metaData text
const metaValueOf = (metaData: string, key: string): string | undefined =>
  metaData
    .split(META_PAIR_SEPARATOR)
    .map((pair) => pair.split(META_KEY_VALUE_SEPARATOR))
    .find(([name]) => name.trim() === key)?.[1]
    ?.trim();

// The text of one error as the server sends it: a plain message, or an
// object with one (e.g. { propertyName, message, metaData })
const messageOf = (item: unknown): string | undefined => {
  if (typeof item === "string") return item || undefined;
  if (
    item !== null &&
    typeof item === "object" &&
    "message" in item &&
    typeof item.message === "string"
  ) {
    return item.message || undefined;
  }
  return undefined;
};

/**
 * The first error message in an API error response; the app shows one.
 * Accepts the shapes the server uses: a list of error objects
 * ([{ propertyName, message }]), field -> messages
 * ({ Email: ["Invalid email"] }), or field -> error objects. Anything else
 * is ignored.
 *
 * @param errors - The `errors` of an API result, as received
 * @returns The first message found, or `undefined` if there is none
 * @example firstErrorMessage([{ propertyName: "Payout.CABankNameCode", message: "Bank Code is required field." }]); // "Bank Code is required field."
 */
export const firstErrorMessage = (errors?: unknown): string | undefined =>
  toErrorItems(errors)
    .map(messageOf)
    .find((message) => message !== undefined);

/**
 * A whole number from the errors' metaData (e.g. the attempts left after
 * a wrong OTP), from the first error that has the key.
 *
 * @param errors - The `errors` of an API result, as received
 * @param key - The metaData key (e.g. "RemainingAttempts")
 * @returns The number, or `undefined` when no error has the key or its
 *   value isn't a whole number
 * @example errorMetaNumber([{ propertyName: "OTP.Invalid", message: "Invalid OTP code.", metaData: "RemainingAttempts: 4" }], "RemainingAttempts"); // 4
 */
export const errorMetaNumber = (
  errors: unknown,
  key: string,
): number | undefined => {
  const value = toErrorItems(errors)
    .map(metaDataOf)
    .map((metaData) => (metaData ? metaValueOf(metaData, key) : undefined))
    .find(Boolean);
  if (!value) return undefined;

  const number = Number(value);
  return Number.isInteger(number) ? number : undefined;
};
