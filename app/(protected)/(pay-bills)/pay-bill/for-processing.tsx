/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-12-02
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../../src/store";
import { router, Stack } from "expo-router";
import { ROUTES } from "../../../../src/constants/routes";
import { clearPayBill } from "../../../../src/store/slices/payBillSlice";
import { BackHandler } from "react-native";
import { PayBillForProcessing } from "../../../../src/components/features/biller/PayBillForProcessing";

// Pay Bills' "Transaction Details", after a successful payment. The payment
// is sent: there's no going back to the flow
export default function PayBillForProcessingScreen() {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((s) => s.payBill);
  // Read once: clearing the draft on leaving must not blank the page while
  // it animates away
  const [paid] = useState(draft);

  // Leaves the finished flow, and forgets it
  const goToDashboard = useCallback(() => {
    router.dismissTo(ROUTES.HOME);
    dispatch(clearPayBill());
  }, [dispatch]);

  // Android back: the payment is already sent, so it leaves the flow
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        goToDashboard();
        return true;
      },
    );
    return () => subscription.remove();
  }, [goToDashboard]);

  const { form, biller, companyDetails, confirmation, sentAt } = paid;
  // Only reachable through a successful payment, which sets all of them
  if (!form || !biller || !confirmation || !sentAt) return null;

  return (
    <>
      {/* No swipe back to the flow */}
      <Stack.Screen options={{ gestureEnabled: false }} />

      <PayBillForProcessing
        form={form}
        biller={biller}
        companyDetails={companyDetails}
        confirmation={confirmation}
        sentAt={sentAt}
        onDone={goToDashboard}
      />
    </>
  );
}
