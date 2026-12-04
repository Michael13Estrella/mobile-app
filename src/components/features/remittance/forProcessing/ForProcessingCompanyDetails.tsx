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

import { COMPANY_PHONE_COUNTRY } from "../../../../constants/phone";
import { useTranslation } from "../../../../hooks/useTranslation";
import { CompanyDetailsFormValues } from "../../../../schemas/remittance/companyDetailsSchema";
import { formatPhoneNumber } from "../../../../utils/format/phone";
import { ForProcessingRow, ForProcessingValue } from "./ForProcessingRow";

type ForProcessingCompanyDetailsProps = Readonly<{
  companyDetails: CompanyDetailsFormValues;
}>;

/**
 * For Processing's Additional Details (only when they were asked for): the
 * company address and tel. no.
 *
 * @example {companyDetails && <ForProcessingCompanyDetails companyDetails={companyDetails} />}
 */
export function ForProcessingCompanyDetails({
  companyDetails,
}: ForProcessingCompanyDetailsProps) {
  const { t } = useTranslation();

  return (
    <>
      <ForProcessingRow label={t("sendMoney.review.companyAddress")}>
        <ForProcessingValue text={companyDetails.companyAddress} />
      </ForProcessingRow>
      <ForProcessingRow label={t("sendMoney.review.companyTelNo")}>
        <ForProcessingValue
          text={formatPhoneNumber(
            COMPANY_PHONE_COUNTRY,
            companyDetails.companyTelNo,
          )}
        />
      </ForProcessingRow>
    </>
  );
}
