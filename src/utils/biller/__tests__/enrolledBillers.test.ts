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

import {
  CREDIT_CARD_BILLER_CODES,
  MAX_PICKER_RECENT_BILLERS,
} from "../../../constants/biller";
import {
  getEnrolledBillerNumber,
  isCreditCardEnrolledBiller,
  maskCardNumber,
  matchesEnrolledBillerSearch,
  sortBillersByName,
  splitPickerBillers,
} from "../enrolledBillers";

describe("getEnrolledBillerNumber", () => {
  it("shows a subscriber number as saved", () => {
    expect(
      getEnrolledBillerNumber({
        bpUtilityCode: "797",
        bpSubscriberNo: "1002 3345",
      }),
    ).toBe("1002 3345");
  });

  it("shows only a card number's last digits", () => {
    expect(
      getEnrolledBillerNumber({
        bpUtilityCode: CREDIT_CARD_BILLER_CODES[0],
        bpSubscriberNo: "5412750012344821",
      }),
    ).toBe("•••• 4821");
  });
});

describe("matchesEnrolledBillerSearch", () => {
  const biller = { bpSubscriberName: "HOME CABLE", beneAlias: "Condo" };

  it("matches everything when the search is empty", () => {
    expect(matchesEnrolledBillerSearch(biller, "  ")).toBe(true);
  });

  it("matches the name or alias, ignoring case", () => {
    expect(matchesEnrolledBillerSearch(biller, "cable")).toBe(true);
    expect(matchesEnrolledBillerSearch(biller, "CONDO")).toBe(true);
  });

  it("doesn't match other text", () => {
    expect(matchesEnrolledBillerSearch(biller, "metrobank")).toBe(false);
  });
});

describe("isCreditCardEnrolledBiller", () => {
  it("knows the card billers", () => {
    expect(
      isCreditCardEnrolledBiller({
        bpUtilityCode: CREDIT_CARD_BILLER_CODES[0],
      }),
    ).toBe(true);
    expect(isCreditCardEnrolledBiller({ bpUtilityCode: "797" })).toBe(false);
  });
});

describe("maskCardNumber", () => {
  it("hides every group but the last digits", () => {
    expect(maskCardNumber("5412750012344821")).toBe("•••• •••• •••• 4821");
  });

  it("uses the short mask for a number that isn't a full card number", () => {
    expect(maskCardNumber("12344821")).toBe("•••• 4821");
  });
});

// Billers named "B1", "B2", …: only the name matters here
const namedBillers = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    bpSubscriberName: `B${index + 1}`,
  }));

describe("sortBillersByName", () => {
  it("sorts A-Z without changing the list", () => {
    const billers = [
      { bpSubscriberName: "HOME CABLE" },
      { bpSubscriberName: "DESTINY CABLE-INTERNET" },
    ];
    expect(sortBillersByName(billers).map((b) => b.bpSubscriberName)).toEqual([
      "DESTINY CABLE-INTERNET",
      "HOME CABLE",
    ]);
    expect(billers[0].bpSubscriberName).toBe("HOME CABLE");
  });
});

describe("splitPickerBillers", () => {
  it("keeps the first ones as recent, in the list's order", () => {
    const { recent } = splitPickerBillers(namedBillers(7));
    expect(recent).toHaveLength(MAX_PICKER_RECENT_BILLERS);
    expect(recent[0].bpSubscriberName).toBe("B1");
  });

  it("puts every other biller in others, A-Z", () => {
    const billers = [
      ...namedBillers(MAX_PICKER_RECENT_BILLERS),
      { bpSubscriberName: "ZETA" },
      { bpSubscriberName: "ALPHA" },
    ];
    expect(
      splitPickerBillers(billers).others.map((b) => b.bpSubscriberName),
    ).toEqual(["ALPHA", "ZETA"]);
  });

  it("has no others with only a few billers", () => {
    const { recent, others } = splitPickerBillers(namedBillers(2));
    expect(recent).toHaveLength(2);
    expect(others).toEqual([]);
  });
});
