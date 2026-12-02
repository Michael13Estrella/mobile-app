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

import { WALLET_CURRENCY } from "../../../../constants/currency";
import { useAppTheme } from "../../../../hooks/useAppTheme";
import { useFormatMoney } from "../../../../hooks/useFormatMoney";
import { useTranslation } from "../../../../hooks/useTranslation";
import { AppText } from "../../../common/AppText";
import { ReviewRow } from "./ReviewRow";

type ReviewWalletRowProps = Readonly<{
  // The wallet's available balance (JPY); null when unknown
  walletBalance: number | null;
}>;

/**
 * Review's "From": the JPY wallet, and its balance under it.
 *
 * @example <ReviewWalletRow walletBalance={wallet?.currentBalance ?? null} />
 */
export function ReviewWalletRow({ walletBalance }: ReviewWalletRowProps) {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const formatMoney = useFormatMoney();

  return (
    <ReviewRow label={t("sendMoney.review.from")}>
      <AppText typographyType="body2" color={colors.textPrimary}>
        {t("sendMoney.review.wallet", { currency: WALLET_CURRENCY })}
      </AppText>
      {walletBalance !== null && (
        <AppText
          typographyType="body3"
          weight="bold"
          color={colors.textTertiary}
        >
          {formatMoney(walletBalance, WALLET_CURRENCY)}
        </AppText>
      )}
    </ReviewRow>
  );
}
