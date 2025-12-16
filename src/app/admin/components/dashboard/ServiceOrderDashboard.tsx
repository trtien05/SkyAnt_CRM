import { ViewState } from "@/type/other/viewState";
import { Card, Select, Space } from "antd";
import { useState } from "react";
import { PieChart, Pie, Cell, Legend } from "recharts";
import { useServiceOrders } from "../../hooks/use-service-orders";

export default function ServiceOrderDashboard() {
  const [viewState, setViewState] = useState<ViewState>("weekly");
  const { isLoading, data: serviceOrdersData } =
    useServiceOrders(viewState);

  // Colors for pie chart segments
  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#8884D8",
    "#82CA9D",
    "#FFC658",
  ];

  // Interface for pie chart label entry
  interface PieLabelEntry {
    cx?: number;
    cy?: number;
    midAngle?: number;
    outerRadius?: number;
    percent?: number;
    index?: number;
    name?: string;
  }

  // Custom label function for pie chart
  // Custom label function for pie chart
  const renderCustomizedLabel = (entry: PieLabelEntry) => {
    const {
      cx = 0,
      cy = 0,
      midAngle = 0,
      outerRadius = 0,
      percent = 0,
      name = "",
    } = entry;

    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 30; // Position labels outside the pie
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    // Only show percentage if it's greater than 2% to avoid cluttering
    if (percent < 0.02) {
      return null;
    }

    // Find the revenue for this service
    const serviceData = serviceOrdersData.find(
      (item) => item.service === name
    );
    const revenue = serviceData?.totalRevenue || 0;

    return (
      <text
        x={x}
        y={y}
        fill="#333"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize={10}
        fontWeight="500"
      >
        <tspan x={x} dy="0">{`${(percent * 100).toFixed(1)}%`}</tspan>
        <tspan
          x={x}
          dy="12"
        >{`${revenue.toLocaleString()} VNĐ`}</tspan>
      </text>
    );
  };

  const chartData = serviceOrdersData.map((item) => ({
    service: item.service,
    totalRevenue: item.totalRevenue,
  }));

  return (
    <Card
      title="Phân tích đăng ký dịch vụ"
      loading={isLoading}
      className="box-shadow-card"
      style={{ height: "100%", maxHeight: 400 }}
      extra={
        <Space>
          <Select
            value={viewState}
            style={{ width: 120 }}
            options={[
              { value: "weekly", label: "Tuần" },
              { value: "monthly", label: "Tháng" },
              { value: "annual", label: "Năm" },
            ]}
            onChange={setViewState}
          />
        </Space>
      }
    >
      <PieChart
        style={{
          width: "100%",
          height: 300,
          aspectRatio: 1.618,
          maxHeight: "70vh",
        }}
        responsive
      >
        <Pie
          data={chartData}
          dataKey="totalRevenue"
          cx="50%"
          cy="50%"
          outerRadius={90}
          fill="#82ca9d"
          isAnimationActive={true}
          startAngle={80}
          endAngle={400}
          label={renderCustomizedLabel}
          nameKey="service"
          animationDuration={800}
        >
          {serviceOrdersData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Legend />
      </PieChart>
    </Card>
  );
}
