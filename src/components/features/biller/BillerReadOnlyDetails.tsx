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

import { useTranslation } from "../../../hooks/useTranslation";
import { EnrolledBiller } from "../../../types";
import {
  getEnrolledBillerNumber,
  isCreditCardEnrolledBiller,
} from "../../../utils/biller/enrolledBillers";
import {
  findPhoneCountryOfNumber,
  formatInternationalPhoneNumber,
} from "../../../utils/format/phone";
import { PHONE_FLAG_SHAPE, PHONE_FLAG_SIZE } from "../../form/AppPhoneInput";
import { ReadOnlyField } from "../../form/ReadOnlyField";
import { BrandCountryFlag } from "../../icons";

type BillerReadOnlyDetailsProps = Readonly<{
  biller: EnrolledBiller;
}>;

/**
 * The picked biller's saved details on the Pay Bills form, read-only: its
 * subscriber number (a card's last digits only), and the docs number and
 * buyer's phone when it has them.
 *
 * @example {selectedBiller && <BillerReadOnlyDetails biller={selectedBiller} />}
 */
export function BillerReadOnlyDetails({ biller }: BillerReadOnlyDetailsProps) {
  const { t } = useTranslation();
  const phoneCountry = findPhoneCountryOfNumber(biller.bpTelNo);

  return (
    <>
      <ReadOnlyField
        label={
          isCreditCardEnrolledBiller(biller)
            ? t("billerFields.creditCardNo.label")
            : t("billerFields.subscriberNo.label")
        }
        value={getEnrolledBillerNumber(biller)}
      />

      {!!biller.bpDocuRefNo && (
        <ReadOnlyField
          label={t("billerFields.docRefNo.label")}
          value={biller.bpDocuRefNo}
        />
      )}

      {!!biller.bpTelNo && (
        <ReadOnlyField
          label={t("billerFields.telNo.label")}
          value={formatInternationalPhoneNumber(biller.bpTelNo)}
          leading={
            phoneCountry && (
              <BrandCountryFlag
                code={phoneCountry.isoAlpha2}
                size={PHONE_FLAG_SIZE}
                shape={PHONE_FLAG_SHAPE}
              />
            )
          }
        />
      )}
    </>
  );
}
