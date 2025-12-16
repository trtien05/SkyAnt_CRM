"use client";
import { Button, Card, Table, Tag, Typography, Space } from "antd";
import { useRouter } from "next/navigation";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import type { ColumnsType } from "antd/es/table";
import { Order } from "@/type/order/order";
import { useNearByOrders } from "../../hooks/use-nearby-orders";
import formatLargeCurrency from "@/utils/format-large-currency";
import formatPaymentMethod from "@/utils/format-payment-method";

const { Text } = Typography;

const statusConfig = {
  done: {
    color: "#52c41a",
    icon: <CheckCircleOutlined />,
    label: "Hoàn thành",
    bg: "linear-gradient(135deg,#e6fffb,#f6ffed)",
  },
  doing: {
    color: "#1890ff",
    icon: <ClockCircleOutlined />,
    label: "Đang làm",
    bg: "linear-gradient(135deg,#e6f7ff,#e8f7ff)",
  },
  confirm: {
    color: "#faad14",
    icon: <ClockCircleOutlined />,
    label: "Chờ làm",
    bg: "linear-gradient(135deg,#fff7e6,#fffbe6)",
  },
  pending: {
    color: "#722ed1",
    icon: <ClockCircleOutlined />,
    label: "Đã nhận",
    bg: "linear-gradient(135deg,#f3e8ff,#faf0ff)",
  },
  cancel: {
    color: "#ff4d4f",
    icon: <ClockCircleOutlined />,
    label: "Đã hủy",
    bg: "linear-gradient(135deg,#fff1f0,#fff4f4)",
  },
};

const orderColumns: ColumnsType<Order> = [
  {
    title: (
      <div style={{ textAlign: "center", width: "100%" }}>STT</div>
    ),
    dataIndex: "index",
    key: "index",
    render: (_: string, __: Order, index: number) => index + 1,
    align: "center",
  },
  {
    title: (
      <div style={{ textAlign: "center", width: "100%" }}>Mã đơn</div>
    ),
    dataIndex: "idView",
    key: "idView",
    render: (text: string) => <Tag color="blue">{text}</Tag>,
    align: "center",
  },
  {
    title: (
      <div style={{ textAlign: "center", width: "100%" }}>
        Thời gian
      </div>
    ),
    dataIndex: "createdAt",
    key: "createdAt",
    render: (time: string) => (
      <Text>
        {dayjs(time).format("HH:mm")}
        <br />
        {dayjs(time).format("DD/MM/YYYY")}
      </Text>
    ),
    align: "center",
  },
  {
    title: (
      <div style={{ textAlign: "center", width: "100%" }}>
        Khách hàng
      </div>
    ),
    dataIndex: "customerName",
    render: (_: string, record: Order) => (
      <Space style={{ width: "100%" }} size={12} align="center">
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontWeight: 600,
              fontSize: "14px",
              marginBottom: 2,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
            title={record.customerName}
          >
            {record.customerName}
          </div>
          <div
            style={{
              color: "#888",
              fontSize: "12px",
            }}
          >
            SĐT: {record.customerPhone}
          </div>
        </div>
      </Space>
    ),
    align: "center",
  },
  {
    title: (
      <div style={{ textAlign: "center", width: "100%" }}>
        Dịch vụ
      </div>
    ),
    width: 200,
    dataIndex: "serviceName",
    key: "serviceName",
    align: "center",
    render: (_: string, record: Order) => (
      <div>
        <Text>
          {record.serviceId ? record.serviceId.name : "Chưa xác định"}
        </Text>
        <Text
          style={{ display: "block", color: "#888", fontSize: 11 }}
        >
          {record.optionalService
            ? record.optionalService
                .map((item) => item.name)
                .join(", ")
            : "Không có dịch vụ"}
        </Text>
      </div>
    ),
  },
  {
    title: (
      <div style={{ textAlign: "center", width: "100%" }}>
        Thời gian <br /> làm việc
      </div>
    ),
    dataIndex: "dateWork",
    key: "dateWork",
    render: (dateWork: string) => (
      <Text>
        {dayjs(dateWork).format("HH:mm")}
        <br />
        {dayjs(dateWork).format("DD/MM/YYYY")}
      </Text>
    ),
    align: "center",
  },

  {
    title: (
      <div style={{ textAlign: "center", width: "100%" }}>CTV</div>
    ),
    dataIndex: "collaboratorName",
    render: (_: string, record: Order) => (
      <div style={{ width: "100%" }}>
        <div
          style={{
            fontWeight: 600,
            fontSize: "14px",
            marginBottom: 2,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
          title={record.collaboratorName}
        >
          {record.collaboratorName || "Chưa có"}
        </div>
        <div style={{ color: "#888", fontSize: "12px" }}>
          {record.collaboratorPhone ? `SĐT: ${record.collaboratorPhone}` : "-"}
        </div>
      </div>
    ),
    align: "center",
  },
  {
    title: (
      <div style={{ textAlign: "center", width: "100%" }}>
        Số tiền (VNĐ)
      </div>
    ),
    dataIndex: "totalFee",
    key: "totalFee",
    render: (totalFee: string, record: Order) => (
      <div>
        <Text strong style={{ color: "#237804", fontSize: 14 }}>
          {isNaN(parseFloat(totalFee))
            ? "0"
            : formatLargeCurrency(parseFloat(totalFee))}
        </Text>

        <br />
        <Text type="secondary" style={{ fontSize: 11 }}>
          {formatPaymentMethod(record.paymentMethod)}
        </Text>
      </div>
    ),
    align: "center",
  },
  {
    title: (
      <div style={{ textAlign: "center", width: "100%" }}>
        Trạng thái
      </div>
    ),
    dataIndex: "status",
    key: "status",
    render: (status: string) => {
      const config =
        statusConfig[status as keyof typeof statusConfig] ||
        statusConfig["confirm"];
      return (
        <Tag
          icon={config.icon}
          style={{
            borderRadius: 8,
            color: config.color,
            background: config.bg,
            padding: "4px 10px",
            fontWeight: 600,
          }}
        >
          {config.label}
        </Tag>
      );
    },
    align: "center",
  },
];

export default function NearByOrder() {
  const router = useRouter();
  const { isLoading, recentOrders } = useNearByOrders();
  return (
    <Card
      title="Lịch sử đơn hàng"
      extra={
        <Button
          type="link"
          onClick={() => router.push("/admin/orders")}
        >
          Xem tất cả
        </Button>
      }
      className="box-shadow-card"
    >
      <Table
        loading={isLoading}
        rowKey="_id"
        columns={orderColumns}
        dataSource={recentOrders.slice(0, 5)}
        pagination={false}
        size="small"
        style={{ fontSize: "12px" }}
        className="small-font-table impressive-table"
        rowClassName={() => "impressive-row"}
      />
      <style jsx>{`
        :global(.small-font-table .ant-table-tbody > tr > td),
        :global(.small-font-table .ant-table-thead > tr > th) {
          font-size: 12px !important;
        }
        :global(.small-font-table .ant-typography) {
          font-size: 12px !important;
        }
        :global(.small-font-table .ant-tag) {
          font-size: 11px !important;
        }
        :global(.impressive-table .ant-table-thead > tr > th) {
          background: linear-gradient(90deg, #fafafa, #fff);
          font-weight: 700;
          color: #222;
          border-bottom: 2px solid rgba(0, 0, 0, 0.06);
        }
        :global(.impressive-row) {
          transition:
            transform 0.12s ease,
            box-shadow 0.12s ease;
        }

        :global(
          .impressive-table .ant-table-tbody > tr:nth-child(odd) > td
        ) {
          background: linear-gradient(
            180deg,
            rgba(250, 250, 250, 0.02),
            rgba(250, 250, 250, 0)
          );
        }
        :global(.impressive-table .ant-table-tbody > tr > td) {
          padding: 12px 12px !important;
          vertical-align: middle;
        }
        @media (max-width: 900px) {
          :global(.impressive-table .ant-table-thead) {
            display: none;
          }
          :global(.impressive-table .ant-table-tbody > tr > td) {
            display: block;
            width: 100%;
          }
          :global(.impressive-table .ant-table-tbody > tr) {
            display: block;
            margin-bottom: 12px;
          }
        }
      `}</style>
    </Card>
  );
}
