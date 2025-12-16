import React from "react";
import { Tooltip } from "antd";

export const formatNumberShort = (value: number): string => {
  if (value < 1_000) return value.toString();

  if (value < 1_000_000)
    return `${(value / 1_000).toFixed(1).replace(/\.0$/, "")} nghìn`;

  if (value < 1_000_000_000)
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")} triệu`;

  return `${(value / 1_000_000_000).toFixed(1).replace(/\.0$/, "")} tỷ`;
};

export function formatLargeNumber(
  amount: number | string | undefined | null
): React.ReactNode {
  const n = Number(amount) || 0;

  if (n >= 1_000_000_000) {
    const short = (n / 1_000_000_000).toFixed(2).replace(/\.00$/, "");
    return <Tooltip title={n.toLocaleString()}>{short} tỷ</Tooltip>;
  }

  if (n >= 1_000_000) {
    const short = (n / 1_000_000).toFixed(2).replace(/\.00$/, "");
    return (
      <Tooltip title={n.toLocaleString()}>{short} triệu</Tooltip>
    );
  }

  if (n >= 1_000) {
    const short = (n / 1_000).toFixed(2).replace(/\.00$/, "");
    return (
      <Tooltip title={n.toLocaleString()}>{short} nghìn</Tooltip>
    );
  }

  return formatNumberShort(n);
}

export default formatLargeNumber;
