import { Revenue } from "@/type/dashboard/revenue";
import { Card, Select, Space } from "antd";
import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useRevenue } from "../../hooks/use-revenue";

export default function RevenueDashboard() {
  const [viewState, setViewState] = useState<
    "weekly" | "monthly" | "annual"
  >("weekly");
  const { isLoading, data: areaData } = useRevenue(viewState);

  interface TooltipPayload {
    color: string;
    dataKey: string;
    value: number;
    payload?: Revenue;
  }

  interface CustomTooltipProps {
    active?: boolean;
    payload?: TooltipPayload[];
    label?: string;
  }

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      const data = payload[0]?.payload; // Get the full data object
      return (
        <div
          style={{
            backgroundColor: "white",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <p style={{ margin: 0, fontWeight: "bold" }}>
            {`${label}`}
          </p>
          <p
            style={{ margin: 0, color: "#722323", textAlign: "left" }}
          >
            Doanh thu: {Number(data?.GMV || 0).toLocaleString()} VNĐ
          </p>
          <p
            style={{ margin: 0, color: "#1890ff", textAlign: "left" }}
          >
            Số đơn hàng: {data?.orderCount || 0}
          </p>
        </div>
      );
    }
    return null;
  };

  // Format Y-axis for currency
  const formatYAxis = (value: number) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}K`;
    }
    return value.toString();
  };

  return (
    <Card
      title={"Biểu đồ doanh thu"}
      className="box-shadow-card"
      loading={isLoading}
      extra={
        <Space>
          <Select
            value={viewState}
            style={{ width: 120 }}
            options={[
              { value: "weekly", label: "Theo tuần" },
              { value: "monthly", label: "Theo Tháng" },
              { value: "annual", label: "Theo Năm" },
            ]}
            onChange={setViewState}
          />
          {/* <RangePicker
                    value={dateRange}
                    onChange={dates => setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs])}
                    format="DD/MM/YYYY"
                  /> */}
        </Space>
      }
    >
      <LineChart
        data={areaData}
        style={{ width: "100%", height: 300 }}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        responsive
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="dateDisplay" />
        <YAxis yAxisId="left" tickFormatter={formatYAxis} />
        <Tooltip content={<CustomTooltip />} />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="GMV"
          stroke="#722323"
          strokeWidth={2}
          dot={{ fill: "#722323", strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, stroke: "#722323", strokeWidth: 2 }}
          name="Doanh thu (VNĐ)"
        />
      </LineChart>
    </Card>
  );
}
