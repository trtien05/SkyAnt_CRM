import { Avatar, Card, Select, Space } from "antd";

import { UserOutlined } from "@ant-design/icons";
import { useState } from "react";
import { ViewState } from "@/type/other/viewState";
import { useTopCollab } from "../../hooks/use-top-collab";
import formatLargeCurrency from "@/utils/format-large-currency";

export default function TopCTVDashboard() {
  const [viewState, setViewState] = useState<ViewState>("weekly");
  const { isLoading, data: topUser } = useTopCollab(viewState);
  if (topUser.length === 0) {
    return (
      <Card
        title="Top 3 Cộng tác viên"
        style={{ height: "100%" }}
        className="box-shadow-card"
        loading={isLoading}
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
        <div style={{ textAlign: "center", padding: "20px" }}>
          Không có dữ liệu
        </div>
      </Card>
    );
  }

  return (
    <Card
      title="Top 3 Cộng tác viên"
      className="box-shadow-card"
      style={{ height: "100%" }}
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
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {topUser.slice(0, 3).map(
          (user, index) =>
            user.collaboratorId &&
            user.collaboratorId.userId && (
              <div
                key={user.collaboratorId._id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px",
                  backgroundColor:
                    index === 0
                      ? "#fff7e6"
                      : index === 1
                        ? "#f6ffed"
                        : "#f0f5ff",
                  borderRadius: "8px",
                  border: `2px solid ${index === 0 ? "#ffd666" : index === 1 ? "#b7eb8f" : "#91d5ff"}`,
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor:
                      index === 0
                        ? "#faad14"
                        : index === 1
                          ? "#52c41a"
                          : "#1890ff",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    marginRight: "12px",
                  }}
                >
                  {index + 1}
                </div>
                <Avatar
                  size={40}
                  icon={<UserOutlined />}
                  style={{ marginRight: "12px" }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{ fontWeight: "bold", fontSize: "14px" }}
                  >
                    {user.collaboratorId.userId.fullName}
                  </div>
                  <div style={{ fontSize: "12px", color: "#666" }}>
                    {user.totalCount} đơn hàng
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontWeight: "bold",
                      color: "#52c41a",
                      fontSize: "14px",
                    }}
                  >
                    {formatLargeCurrency(user.totalFee || 0)}
                  </div>
                  <div style={{ fontSize: "11px", color: "#999" }}>
                    Doanh thu
                  </div>
                </div>
              </div>
            )
        )}
      </div>
    </Card>
  );
}
