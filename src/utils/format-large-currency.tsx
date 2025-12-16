import React from "react";
import { Tooltip } from "antd";
import { formatCurrency } from "./format-currency";

/**
 * Format a large VND amount into a compact display with Vietnamese units.
 * Returns a React node so it can be embedded directly in Ant Design components.
 *
 * Examples:
 *  - 1_500_000_000 => "1.5 tỷ" (tooltip: "1.500.000.000 ₫")
 *  - 2_300_000 => "2.3 triệu"
 */
export function formatLargeCurrency(
  amount: number | string | undefined | null
): React.ReactNode {
  const n = Number(amount) || 0;

  if (n >= 1_000_000_000) {
    const short = (n / 1_000_000_000).toFixed(2).replace(/\.00$/, "");
    return <Tooltip title={formatCurrency(n)}>{short} tỷ</Tooltip>;
  }

  if (n >= 1_000_000) {
    const short = (n / 1_000_000).toFixed(2).replace(/\.00$/, "");
    return <Tooltip title={formatCurrency(n)}>{short} triệu</Tooltip>;
  }

  if (n >= 1_000) {
    const short = (n / 1_000).toFixed(2).replace(/\.00$/, "");
    return <Tooltip title={formatCurrency(n)}>{short} nghìn</Tooltip>;
  }

  return formatCurrency(n);
}

export default formatLargeCurrency;
