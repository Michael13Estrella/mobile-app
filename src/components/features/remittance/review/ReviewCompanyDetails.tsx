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

import { COMPANY_PHONE_COUNTRY } from "../../../../constants/phone";
import { useAppTheme } from "../../../../hooks/useAppTheme";
import { useTranslation } from "../../../../hooks/useTranslation";
import { CompanyDetailsFormValues } from "../../../../schemas/remittance/companyDetailsSchema";
import { formatPhoneNumber } from "../../../../utils/format/phone";
import { AppDivider } from "../../../common/AppDivider";
import { AppText } from "../../../common/AppText";
import { ReviewRow } from "./ReviewRow";

type ReviewCompanyDetailsProps = Readonly<{
  companyDetails: CompanyDetailsFormValues;
}>;

/**
 * Review's Additional Details (only when they were asked for): a divider,
 * then the company address and tel. no.
 *
 * @example {companyDetails && <ReviewCompanyDetails companyDetails={companyDetails} />}
 */
export function ReviewCompanyDetails({
  companyDetails,
}: ReviewCompanyDetailsProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  return (
    <>
      <AppDivider />
      <ReviewRow label={t("sendMoney.review.companyAddress")}>
        <AppText typographyType="body2" color={colors.textPrimary}>
          {companyDetails.companyAddress}
        </AppText>
      </ReviewRow>
      <ReviewRow label={t("sendMoney.review.companyTelNo")}>
        <AppText typographyType="body2" color={colors.textPrimary}>
          {formatPhoneNumber(
            COMPANY_PHONE_COUNTRY,
            companyDetails.companyTelNo,
          )}
        </AppText>
      </ReviewRow>
    </>
  );
}
