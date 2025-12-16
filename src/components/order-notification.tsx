"use client";
import { connectSocket, socket } from "@/utils/socket";
import { Badge, Button, Dropdown } from "antd";
import { BellOutlined } from "@ant-design/icons";
import { useCallback, useEffect, useRef, useState } from "react";
import { fetchOrderNotifications } from "@/api/notifications/order-notifications";
import { isDetailResponse } from "@/utils/response-handler";
import { notify } from "./Notification";
import { formatDDMMYYYY, formatTime } from "@/utils/format-datetime";
import Loading from "./Loading";
import Link from "next/link";

interface Order {
  _id: string;
  idView: string;
  serviceName: string;
  address: string;
  dateWork: string;
  endDateWork: string;
  paymentMethod: string;
  totalFee: number;
  message?: string;
}

export default function OrderNotification() {
  const isMountedRef = useRef(true);
  const [orderNotifications, setOrderNotifications] = useState<
    Order[]
  >([]);
  const [loading, setLoading] = useState(false);
  const fetchNotifications = useCallback(async () => {
    if (!isMountedRef.current) return;
    setLoading(true);
    try {
      const res = await fetchOrderNotifications();
      if (isDetailResponse<Order[]>(res)) {
        if (isMountedRef.current) setOrderNotifications(res.data);
      }
    } catch (err) {
      console.error("Failed to fetch order notifications:", err);
    } finally {
      if (isMountedRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const orderNotificationHandler = async (
    order: Order,
    message: string
  ) => {
    if (!isMountedRef.current) return;
    notify({
      type: message === "new" ? "info" : "success",
      message:
        message === "new"
          ? "Có đơn hàng mới"
          : "Đơn hàng đã được giao cho đối tác",
      description: (
        <div>
          <div>Mã đơn hàng: {order.idView}</div>
          <div>
            Thời gian: {formatTime(order.dateWork)} -{" "}
            {formatTime(order.endDateWork)}
          </div>
          <div>Ngày: {formatDDMMYYYY(order.dateWork)}</div>
          <div>Địa chỉ: {order.address}</div>
          <div>Phương thức thanh toán: {order.paymentMethod}</div>
          <div>Tổng phí: {order.totalFee.toLocaleString()}₫</div>
        </div>
      ),
    });
    await fetchNotifications();
  };

  useEffect(() => {
    // Track mount status to avoid running Antd CSS-in-JS updates after unmount
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    connectSocket();

    socket.on("orderNotification", (order) =>
      orderNotificationHandler(order, "new")
    );
    socket.on("acceptOrderNotification", (order) =>
      orderNotificationHandler(order, "accepted")
    );

    return () => {
      socket.off("orderNotification");
      socket.off("acceptOrderNotification");
      socket.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const menu =
    orderNotifications?.length === 0
      ? {
          items: [
            {
              key: "no-notifications",
              label: (
                <div className="p-2 text-center text-gray-500">
                  No notifications
                </div>
              ),
            },
          ],
        }
      : {
          items: orderNotifications.map((item, index) => ({
            key: index,
            label: (
              <Link
                href={`/orders/${item._id}`}
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  backgroundColor:
                    item.message === "accepted"
                      ? "#f0fdf4"
                      : item.message === "new"
                        ? "#eff6ff"
                        : "#f9fafb",
                  display: "block",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#f3f4f6")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    item.message === "accepted"
                      ? "#f0fdf4"
                      : item.message === "new"
                        ? "#eff6ff"
                        : "#f9fafb")
                }
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: 500,
                  }}
                >
                  Đơn hàng mới: {item.idView}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: 500,
                  }}
                >
                  Dịch vụ: {item.serviceName}
                </div>
                <div style={{ fontSize: "12px", color: "#4b5563" }}>
                  Thanh toán: {item.paymentMethod} —{" "}
                  {parseFloat(
                    item.totalFee.toString()
                  ).toLocaleString()}
                  ₫
                </div>
              </Link>
            ),
          })),
        };

  if (loading) {
    return <Loading />;
  }
  return (
    <Dropdown
      menu={menu}
      trigger={["click"]}
      popupRender={(menuNode) => (
        <div
          style={{
            maxHeight: "500px",
            overflowY: "auto",
            borderRadius: 6,
          }}
        >
          {menuNode}
        </div>
      )}
    >
      <Badge count={orderNotifications.length} size="default">
        <Button
          shape="circle"
          icon={<BellOutlined />}
          style={{ width: "32px", height: "32px" }}
        />
      </Badge>
    </Dropdown>
  );
}
