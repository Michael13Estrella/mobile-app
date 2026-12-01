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

import { useLocalSearchParams } from "expo-router";
import { PayBillForm } from "../../../../src/components/features/biller/PayBillForm";

// Pay Bills: which biller to pay, from what funds, and how much. Opened
// from the tab (nothing picked) or from Biller Information (that biller picked
// passed as the beneficiaryGuid param)
export default function PayBillScreen() {
  const { beneficiaryGuid } = useLocalSearchParams<{
    beneficiaryGuid?: string;
  }>();

  return <PayBillForm initialBeneficiaryGuid={beneficiaryGuid} />;
}
