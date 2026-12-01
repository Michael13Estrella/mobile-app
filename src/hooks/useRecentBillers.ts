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

import { billerService } from "../services/biller/billerService";
import { useEnrolledBillers } from "./useEnrolledBillers";

/**
 * The remitter's enrolled billers, most recently paid first (the Pay Bills
 * form's biller picker), reloaded each time the screen is shown (e.g. back
 * from "Manage").
 *
 * @returns The billers (null until loaded), the loading/error state and refresh
 * @example const { billers } = useRecentBillers();
 */
export function useRecentBillers() {
  return useEnrolledBillers(billerService.fetchRecentBillers);
}
