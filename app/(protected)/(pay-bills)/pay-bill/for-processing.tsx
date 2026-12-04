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

import { useCallback, useEffect } from "react";
import { useAppDispatch } from "../../../../src/store";
import { router, Stack } from "expo-router";
import { ROUTES } from "../../../../src/constants/routes";
import { clearPayBill } from "../../../../src/store/slices/payBillSlice";
import { BackHandler } from "react-native";
import { ComingSoonScreen } from "../../../../src/components/screens/ComingSoonScreen";

// Pay Bills' "Transaction Details", after a successful payment. The payment
// is sent: there's no going back to the flow
export default function PayBillForProcessingScreen() {
  const dispatch = useAppDispatch();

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

  return (
    <>
      {/* No swipe back to the flow */}
      <Stack.Screen options={{ gestureEnabled: false }} />

      {/* Placeholder until the design: the transaction details and Done */}
      <ComingSoonScreen title="coming soon (pay bill for processing)" />
    </>
  );
}
