/*******************************************************************************************
 * System Name    MBJ Mobile App
 * Author Name    Michael ESTRELLA
 * Create Date    2026-12-07
 *
 * Edit History
 * 1.
 * 2.
 * 3.
 ********************************************************************************************/

import { useCallback, useEffect, useState } from "react";
import { useAppDispatch } from "../store";
import { useAuth } from "./useAuth";
import { useTranslation } from "./useTranslation";
import { biometricService } from "../services/security/biometricService";
import { showToast } from "../store/slices/uiSlice";

/**
 * Profile & Settings' biometrics switch: whether the device has biometrics,
 * whether this user's biometric login is on, and turning it on (enrolls,
 * with the system prompt) or off (revokes it and deletes the key).
 *
 * @returns isAvailable (false: hide the row), isEnabled, isBusy (while
 *   enrolling or revoking), and setBiometrics(on)
 * @example const { isAvailable, isEnabled, isBusy, setBiometrics } = useBiometricSetting();
 */
export const useBiometricSetting = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { user, enableBiometric, disableBiometric } = useAuth();
  const userId = user?.id;

  const [isAvailable, setIsAvailable] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  // The real state: the device has biometrics, and this user opted in and owns the device's key
  useEffect(() => {
    if (!userId) return;
    let active = true;

    const check = async () => {
      const { available } = await biometricService.isAvailable();
      const enabled =
        available && (await biometricService.canUseBiometricLogin(userId));
      if (!active) return;
      setIsAvailable(available);
      setIsEnabled(enabled);
    };
    void check();

    return () => {
      active = false;
    };
  }, [userId]);

  const setBiometrics = useCallback(
    async (on: boolean) => {
      // One at a time: a second tap must not enroll twice
      if (isBusy) return;
      setIsBusy(true);
      try {
        if (on) {
          // false on a cancel or failure (already rolled back)
          const enabled = await enableBiometric();
          setIsEnabled(enabled);
          if (!enabled) {
            dispatch(
              showToast({
                message: t("profileSettings.biometrics.notEnabled"),
                variant: "error",
              }),
            );
          }
        } else {
          // Revokes on the server (best effort), then deletes the key here
          await disableBiometric();
          setIsEnabled(false);
        }
      } finally {
        setIsBusy(false);
      }
    },
    [isBusy, enableBiometric, disableBiometric, dispatch, t],
  );

  return { isAvailable, isEnabled, isBusy, setBiometrics };
};
