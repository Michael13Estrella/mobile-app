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

import CorporateIcon from "../../../../assets/icons/beneficiary/corporate.svg";
import CreditCardIcon from "../../../../assets/icons/biller/credit-card-02.svg";
import { EnrolledBiller } from "../../../types";
import { isCreditCardEnrolledBiller } from "../../../utils/biller/enrolledBillers";

const DEFAULT_SIZE = 24;

type BillerIconProps = Readonly<{
  biller: Pick<EnrolledBiller, "bpUtilityCode">;
  size?: number;
}>;

/**
 * A biller's icon (in the brand gradient): a credit card for card billers,
 * a building for every other one.
 *
 * @example <BillerIcon biller={biller} />
 */
export function BillerIcon({ biller, size = DEFAULT_SIZE }: BillerIconProps) {
  const Icon = isCreditCardEnrolledBiller(biller)
    ? CreditCardIcon
    : CorporateIcon;

  return <Icon width={size} height={size} />;
}
