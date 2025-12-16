import React from "react";
import { Tag } from "antd";
import {
  CreditCardOutlined,
  WalletOutlined,
  CloudServerOutlined,
} from "@ant-design/icons";

export type PaymentMethod = "cash" | "card" | "online" | string;

/**
 * Render a payment method as an Ant Tag with icon and localized label.
 * Returns a React node so it can be embedded directly in tables/fields.
 */
export function formatPaymentMethod(
  method?: PaymentMethod
): React.ReactNode {
  if (!method) return <Tag color="default">Chưa xác định</Tag>;

  const m = String(method);
  switch (m) {
    case "cash":
      return (
        <Tag color="green" icon={<WalletOutlined />}>
          Tiền mặt
        </Tag>
      );
    case "card":
      return (
        <Tag color="blue" icon={<CreditCardOutlined />}>
          Thẻ
        </Tag>
      );
    case "online":
      return (
        <Tag color="purple" icon={<CloudServerOutlined />}>
          Online
        </Tag>
      );
    default:
      return <Tag color="default">{m}</Tag>;
  }
}

export default formatPaymentMethod;
