import { ViewState } from "@/type/other/viewState";
import { Card, Select, Space } from "antd";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useUserDashboard } from "../../hooks/use-user-dashboard";

export default function UserDashBoard() {
  const [viewState, setViewUserState] = useState<ViewState>("weekly");
  const { isLoading, data: dashboardUser } =
    useUserDashboard(viewState);

  return (
    <Card
      title="Khách hàng"
      loading={isLoading}
      style={{ height: "100%", maxHeight: 400 }}
      className="box-shadow-card"
      extra={
        <Space>
          <Select
            value={viewState}
            style={{ width: 120 }}
            options={[
              { value: "weekly", label: "7 ngày" },
              { value: "monthly", label: "4 tuần" },
              { value: "annual", label: "6 tháng" },
            ]}
            onChange={setViewUserState}
          />
        </Space>
      }
    >
      <BarChart
        data={dashboardUser}
        margin={{
          top: 5,
          right: 0,
          left: 0,
          bottom: 0,
        }}
        style={{
          width: "100%",
          maxWidth: "400px",
          maxHeight: "70vh",
          aspectRatio: 1.618,
          height: 300,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar
          dataKey="oldCustomerCount"
          stackId="a"
          fill="#1890ff"
          name="Khách hàng cũ"
        />
        <Bar
          dataKey="newCustomerCount"
          stackId="a"
          name="Khách hàng mới"
          fill="#82ca9d"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </Card>
  );
}
