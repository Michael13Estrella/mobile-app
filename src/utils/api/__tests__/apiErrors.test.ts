/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-10-16
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { errorMetaNumber, firstErrorMessage } from "../apiErrors";

describe("firstErrorMessage", () => {
  it("returns the first message of the first field", () => {
    expect(
      firstErrorMessage({
        Email: ["Invalid email", "Email is required"],
        Password: ["Too short"],
      }),
    ).toBe("Invalid email");
  });

  it("skips fields without messages", () => {
    expect(firstErrorMessage({ Email: [], Password: ["Too short"] })).toBe(
      "Too short",
    );
  });

  it("returns undefined when there are no messages", () => {
    expect(firstErrorMessage(undefined)).toBeUndefined();
    expect(firstErrorMessage({})).toBeUndefined();
    expect(firstErrorMessage({ Email: [] })).toBeUndefined();
  });

  it("reads the server's list of error objects", () => {
    expect(
      firstErrorMessage([
        {
          propertyName: "Payout.CABankNameCode",
          message: "Bank Code is required field.",
          metaData: "",
        },
      ]),
    ).toBe("Bank Code is required field.");
  });

  it("reads error objects grouped by field", () => {
    expect(
      firstErrorMessage({
        CaBankNameCode: [
          { propertyName: "CaBankNameCode", message: "Required" },
        ],
      }),
    ).toBe("Required");
  });

  it("never returns anything but a message", () => {
    expect(
      firstErrorMessage([{ propertyName: "X", metaData: "" }]),
    ).toBeUndefined();
    expect(firstErrorMessage([{ message: 42 }])).toBeUndefined();
    expect(firstErrorMessage("oops")).toBeUndefined();
    expect(firstErrorMessage(null)).toBeUndefined();
  });
});

describe("errorMetaNumber", () => {
  const KEY = "RemainingAttempts";
  const invalidOtp = (metaData?: string) => [
    { propertyName: "OTP.Invalid", message: "Invalid OTP code.", metaData },
  ];

  it("reads the number of the key", () => {
    expect(errorMetaNumber(invalidOtp("RemainingAttempts: 4"), KEY)).toBe(4);
  });

  it("reads 0", () => {
    expect(errorMetaNumber(invalidOtp("RemainingAttempts: 0"), KEY)).toBe(0);
  });

  it("finds the key among other pairs", () => {
    expect(
      errorMetaNumber(invalidOtp("Code: 12, RemainingAttempts: 2"), KEY),
    ).toBe(2);
  });

  it("returns undefined without the key, metaData or errors", () => {
    expect(errorMetaNumber(invalidOtp("Code: 12"), KEY)).toBeUndefined();
    expect(errorMetaNumber(invalidOtp(), KEY)).toBeUndefined();
    expect(errorMetaNumber(invalidOtp(""), KEY)).toBeUndefined();
    expect(errorMetaNumber(undefined, KEY)).toBeUndefined();
  });

  it("returns undefined when the value isn't a whole number", () => {
    expect(
      errorMetaNumber(invalidOtp("RemainingAttempts: four"), KEY),
    ).toBeUndefined();
  });
});
