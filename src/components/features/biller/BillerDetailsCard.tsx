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

import { INTL_LOCALE, JAPAN_TIME_ZONE } from "../../../constants/locale";
import { useTranslation } from "../../../hooks/useTranslation";
import { EnrolledBiller } from "../../../types";
import {
  isCreditCardEnrolledBiller,
  maskCardNumber,
} from "../../../utils/biller/enrolledBillers";
import { formatDate } from "../../../utils/format/formatDate";
import { formatInternationalPhoneNumber } from "../../../utils/format/phone";
import { DetailRow } from "../../common/DetailRow";
import { DetailSection } from "../../common/DetailSection";

type BillerDetailsCardProps = Readonly<{
  biller: EnrolledBiller;
}>;

/**
 * "BILLER DETAILS" on Biller Information: the biller, its subscriber
 * number (a card's last digits only), and the docs number and buyer's
 * phone when it has them.
 *
 * @example <BillerDetailsCard biller={biller} />
 */
export function BillerDetailsCard({ biller }: BillerDetailsCardProps) {
  const { t, locale } = useTranslation();
  const isCreditCard = isCreditCardEnrolledBiller(biller);

  return (
    <DetailSection title={t("billerDetails.sectionTitle")}>
      <DetailRow
        label={t("billerDetails.biller")}
        value={biller.bpSubscriberName}
      />
      <DetailRow
        label={
          isCreditCard
            ? t("billerDetails.creditCardNo")
            : t("billerDetails.subscriberNo")
        }
        value={
          isCreditCard
            ? maskCardNumber(biller.bpSubscriberNo)
            : biller.bpSubscriberNo
        }
      />
      {!!biller.bpDocuRefNo && (
        <DetailRow
          label={t("billerDetails.docRefNo")}
          value={biller.bpDocuRefNo}
        />
      )}
      {!!biller.bpTelNo && (
        <DetailRow
          label={t("billerDetails.telNo")}
          value={formatInternationalPhoneNumber(biller.bpTelNo)}
        />
      )}
      <DetailRow
        label={t("billerDetails.dateEnrolled")}
        value={formatDate(
          biller.dateEnrolled,
          INTL_LOCALE[locale],
          JAPAN_TIME_ZONE,
        )}
      />
    </DetailSection>
  );
}
