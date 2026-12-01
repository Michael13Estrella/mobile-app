/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-10-01
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import {
  PHONE_COUNTRIES,
  PHONE_DIGIT_PLACEHOLDER,
  PHONE_TRUNK_PREFIX,
  PhoneCountry,
} from "../../constants/phone";

/**
 * How many digits a phone number has after the country code (the number
 * of placeholders in the country's template).
 *
 * @param country - The phone country (e.g. `PHONE_COUNTRIES.JP`).
 * @returns The digit count (JP: 10).
 * @example getPhoneDigitCount(PHONE_COUNTRIES.JP); // 10
 */
export const getPhoneDigitCount = (country: PhoneCountry): number =>
  country.template.split("").filter((char) => char === PHONE_DIGIT_PLACEHOLDER)
    .length;

/**
 * Cleans typed or pasted input into the digits after the country code:
 * removes everything but digits, a leading "+<country code>" (e.g. pasted
 * from contacts) and the domestic leading 0, and caps the length.
 *
 * @param country - The phone country.
 * @param text - What was typed or pasted.
 * @returns The national digits ("9012345678").
 * @example toPhoneDigits(PHONE_COUNTRIES.JP, "+81 90-1234-5678"); // "9012345678"
 */
export const toPhoneDigits = (country: PhoneCountry, text: string): string => {
  const digits = text.replace(/\D/g, "");
  const hasCountryPrefix =
    text.trim().startsWith("+") && digits.startsWith(country.dialCode);
  const national = hasCountryPrefix
    ? digits.slice(country.dialCode.length)
    : digits;

  return national.replace(/^0+/, "").slice(0, getPhoneDigitCount(country));
};

/**
 * Whether the digits are a complete number for the country.
 *
 * @param country - The phone country.
 * @param digits - The national digits (from `toPhoneDigits`).
 * @returns `true` when it's exactly the country's digit count, digits only.
 * @example isValidPhoneNumber(PHONE_COUNTRIES.JP, "9012345678"); // true
 */
export const isValidPhoneNumber = (
  country: PhoneCountry,
  digits: string,
): boolean =>
  digits.length === getPhoneDigitCount(country) && /^\d+$/.test(digits);

/**
 * A number in its domestic form: the leading 0, then the digits after the
 * country code.
 *
 * @param digits - The national digits (from `toPhoneDigits`)
 * @returns The number with its leading 0
 * @example toDomesticPhoneNumber("9171234567"); // "09171234567"
 */
export const toDomesticPhoneNumber = (digits: string): string =>
  `${PHONE_TRUNK_PREFIX}${digits}`;

/**
 * A number in its international form, without the "+": the country code,
 * then the digits after it.
 *
 * @param country - The phone country
 * @param digits - The national digits (from `toPhoneDigits`)
 * @returns The country code and the digits
 * @example toInternationalPhoneNumber(PHONE_COUNTRIES.JP, "9012345678"); // "819012345678"
 */
export const toInternationalPhoneNumber = (
  country: PhoneCountry,
  digits: string,
): string => `${country.dialCode}${digits}`;

/**
 * The full number for display (e.g. the confirm screen): the country code,
 * then the digits in the country's template.
 *
 * @param country - The phone country.
 * @param digits - The national digits.
 * @returns The formatted number; missing digits leave their slots empty.
 * @example formatPhoneNumber(PHONE_COUNTRIES.JP, "9012345678"); // "+81 90 - 1234 - 5678"
 */
export const formatPhoneNumber = (
  country: PhoneCountry,
  digits: string,
): string => {
  let next = 0;
  const masked = country.template.replace(
    new RegExp(PHONE_DIGIT_PLACEHOLDER, "g"),
    () => digits[next++] ?? "",
  );

  return `+${country.dialCode} ${masked}`;
};

/**
 * The country of a saved international number (e.g. an enrolled biller's
 * bpTelNo), by its dial code and digit count.
 *
 * @param number - Country code + national digits, no "+"
 * @returns The phone country, or undefined for a number of no known country
 * @example findPhoneCountryOfNumber("639171234567"); // PHONE_COUNTRIES.PH
 */
export const findPhoneCountryOfNumber = (
  number: string,
): PhoneCountry | undefined =>
  Object.values(PHONE_COUNTRIES).find(
    (item) =>
      number.startsWith(item.dialCode) &&
      number.length === item.dialCode.length + getPhoneDigitCount(item),
  );

/**
 * A saved international number for display (e.g. an enrolled biller's
 * bpTelNo): finds its country by the dial code and digit count. A number
 * of no known country is shown as saved.
 *
 * @param number - Country code + national digits, no "+"
 * @returns The formatted number
 * @example formatInternationalPhoneNumber("639171234567"); // "+63 917 123 4567"
 */
export const formatInternationalPhoneNumber = (number: string): string => {
  const country = findPhoneCountryOfNumber(number);
  return country
    ? formatPhoneNumber(country, number.slice(country.dialCode.length))
    : number;
};

/**
 * Digits shown in a template's groups: each "x" takes the next digit.
 *
 * @param template - One "x" per digit (e.g. "xxx xxx xxx xxxx")
 * @param digits - The digits
 * @returns The grouped digits; missing digits leave their slots empty
 * @example fillDigitsTemplate("xxx xxx", "123456"); // "123 456"
 */
export const fillDigitsTemplate = (
  template: string,
  digits: string,
): string => {
  let next = 0;
  return template.replace(
    new RegExp(PHONE_DIGIT_PLACEHOLDER, "g"),
    () => digits[next++] ?? "",
  );
};
