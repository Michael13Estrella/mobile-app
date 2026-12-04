/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-12-04
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import {
  INTL_LOCALE,
  JAPAN_TIME_ZONE,
  JAPAN_TIME_ZONE_LABEL,
} from "../../../../constants/locale";
import { useTranslation } from "../../../../hooks/useTranslation";
import { formatDate, formatTime } from "../../../../utils/format/formatDate";
import { ForProcessingRow, ForProcessingValue } from "./ForProcessingRow";

type ForProcessingDateTimeProps = Readonly<{
  // When the send or payment succeeded (ISO)
  sentAt: string;
}>;

/**
 * For Processing's "Date & time": in the app's language, in Japan time
 * (e.g. "Oct 1, 2026 · 10:30 AM JST").
 *
 * @example <ForProcessingDateTime sentAt={sentAt} />
 */
export function ForProcessingDateTime({ sentAt }: ForProcessingDateTimeProps) {
  const { t, locale } = useTranslation();
  const intlLocale = INTL_LOCALE[locale];

  return (
    <ForProcessingRow label={t("sendMoney.forProcessing.dateTimeLabel")}>
      <ForProcessingValue
        text={t("sendMoney.forProcessing.dateTime", {
          date: formatDate(sentAt, intlLocale, JAPAN_TIME_ZONE),
          time: formatTime(sentAt, intlLocale, JAPAN_TIME_ZONE),
          zone: JAPAN_TIME_ZONE_LABEL,
        })}
      />
    </ForProcessingRow>
  );
}
