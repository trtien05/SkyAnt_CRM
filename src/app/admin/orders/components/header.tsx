import { isDetailResponse } from "@/utils/response-handler";
import { Button, Card, DatePicker, Input, Select, Tag } from "antd";
import dayjs from "dayjs";
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
} from "@ant-design/icons";

import { Typography } from "antd";
import { useRouter } from "next/navigation";
import { useOrderContext } from "../provider/order-provider";
import { useOrderList } from "../hooks/use-order-list";
const { Text } = Typography;
const { RangePicker } = DatePicker;

export default function Header() {
  const router = useRouter();
  const {
    handleOrderSearch,
    createdAtStart,
    setCreatedAtStart,
    createdAtEnd,
    setCreatedAtEnd,
    statusSearch,
    setStatusSearch,
    data,
  } = useOrderContext();

  const { loading } = useOrderList();
  return (
    <>
      <Card
        style={{
          marginBottom: 16,
          borderRadius: 12,
          width: "100%",
          maxWidth: "100%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <h2 style={{ margin: 0 }}>Quản lý đơn hàng</h2>
            <p style={{ color: "gray", fontSize: "16px", margin: 0 }}>
              Quản lý và theo dõi tất cả các đơn hàng trong hệ thống
            </p>
          </div>
          <div>
            <div style={{ display: "flex", gap: 8 }}>
              <Button
                icon={<PlusOutlined />}
                onClick={() =>
                  router.push("/admin/orders/create-customer-order")
                }
              >
                Tạo cá nhân
              </Button>
              <Button
                type="primary"
                onClick={() =>
                  router.push("/admin/orders/create-business-order")
                }
              >
                Tạo doanh nghiệp
              </Button>
            </div>
          </div>
        </div>
      </Card>
      <Card
        style={{
          marginBottom: 16,
          borderRadius: 12,
          width: "100%",
          maxWidth: "100%",
          boxSizing: "border-box",
        }}
        loading={loading}
      >
        <div
          style={{
            display: "flex",
            gap: 16,
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <div>
              <Text
                style={{
                  display: "block",
                  marginBottom: 6,
                  fontWeight: 600,
                }}
              >
                Tìm kiếm đơn hàng
              </Text>
              <Input.Search
                placeholder="Tìm theo mã đơn hoặc khách hàng"
                allowClear
                enterButton={<SearchOutlined />}
                size="middle"
                onSearch={(v) => handleOrderSearch(v)}
                style={{ minWidth: 260, maxWidth: "40%" }}
              />
            </div>

            <div style={{ minWidth: 260, flex: "1 1 300px" }}>
              <Text
                style={{
                  display: "block",
                  marginBottom: 6,
                  fontWeight: 600,
                }}
              >
                Ngày tạo
              </Text>
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <RangePicker
                  placeholder={["Từ", "Đến"]}
                  allowClear
                  value={[
                    createdAtStart ? dayjs(createdAtStart) : null,
                    createdAtEnd ? dayjs(createdAtEnd) : null,
                  ]}
                  onChange={(dates) => {
                    if (dates && dates[0] && dates[1]) {
                      setCreatedAtStart(
                        dates[0].format("YYYY-MM-DD")
                      );
                      setCreatedAtEnd(dates[1].format("YYYY-MM-DD"));
                    } else {
                      setCreatedAtStart("");
                      setCreatedAtEnd("");
                    }
                  }}
                  size="middle"
                  style={{ width: "100%" }}
                  format="DD/MM/YYYY"
                />
              </div>
            </div>

            <div style={{ minWidth: 160, width: 220 }}>
              <Text
                style={{
                  display: "block",
                  marginBottom: 6,
                  fontWeight: 600,
                }}
              >
                Trạng thái
              </Text>
              <Select
                placeholder="Chọn trạng thái"
                allowClear
                value={statusSearch || undefined}
                onChange={(value) => setStatusSearch(value || "")}
                size="middle"
                style={{ width: "100%" }}
              >
                <Select.Option value="done">
                  <Tag color="success">Hoàn thành</Tag>
                </Select.Option>
                <Select.Option value="doing">
                  <Tag color="processing">Đang làm</Tag>
                </Select.Option>
                <Select.Option value="confirm">
                  <Tag color="default">Chờ làm</Tag>
                </Select.Option>
                <Select.Option value="pending">
                  <Tag color="purple">Đã nhận</Tag>
                </Select.Option>
                <Select.Option value="cancel">
                  <Tag color="error">Đã hủy</Tag>
                </Select.Option>
              </Select>
            </div>

            <div
              style={{
                marginLeft: "auto",
                display: "flex",
                gap: 8,
                alignItems: "center",
                marginTop: 24,
              }}
            >
              <Button
                icon={<ReloadOutlined />}
                onClick={() => {
                  handleOrderSearch("");
                  setCreatedAtStart("");
                  setCreatedAtEnd("");
                  setStatusSearch("");
                }}
              >
                Xóa
              </Button>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text type="secondary" style={{ fontSize: 13 }}>
              Tìm thấy{" "}
              {isDetailResponse(data) ? data.pagination?.total : 0}{" "}
              đơn hàng
            </Text>
          </div>
        </div>
      </Card>
    </>
  );
}
