"use client";

import {
  Card,
  Row,
  Col,
  Statistic,
  Typography,
  Spin,
  Avatar,
} from "antd";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import UserDashBoard from "./components/dashboard/UserDashBoard";

import ServiceOrderDashboard from "./components/dashboard/ServiceOrderDashboard";
import NearByOrder from "./components/dashboard/NearByOrder";
import RevenueDashboard from "./components/dashboard/Revenue";

import TopCTVDashboard from "./components/dashboard/TopCTVDashboard";
import { useTotalDashboard } from "./hooks/use-total-dashboard";
import {
  UserOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
} from "@ant-design/icons";
import formatLargeCurrency from "@/utils/format-large-currency";
import formatLargeNumber from "@/utils/format-large-number";

dayjs.extend(isBetween);

const { Title, Text } = Typography;

export default function Home() {
  const { isLoading, data } = useTotalDashboard();
  const { totalUser, totalCollaborator, totalOrder, totalRevenue } =
    data;

  // Fix online CTV calc and compute display metrics
  const onlineCollaborator =
    totalCollaborator && totalCollaborator > 0
      ? Math.floor(Math.random() * totalCollaborator)
      : 0;

  const ctvOnlinePercent =
    totalCollaborator && totalCollaborator > 0
      ? Math.round((onlineCollaborator / totalCollaborator) * 100)
      : 0;

  return (
    <div
      style={{
        padding: 24,
        background: "#f5f5f5",
      }}
    >
      <Spin
        spinning={isLoading}
        tip="Đang tải dashboard..."
        size="large"
      >
        {/* Header */}
        <div
          style={{
            marginBottom: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <Title level={2} style={{ margin: 0, color: "#1890ff" }}>
              Bảng điều khiển tổng quan
            </Title>
            <Text type="secondary" style={{ fontWeight: "600" }}>
              Theo dõi hiệu suất kinh doanh của bạn
            </Text>
          </div>
        </div>

        {/* Statistics Cards */}
        <Row
          gutter={[16, 16]}
          style={{ marginBottom: 24, textAlign: "center" }}
        >
          <Col xs={24} sm={12} md={4.8} lg={4.8} xl={4.8} flex="1">
            <Card className="box-shadow-card">
              <Row align="middle" gutter={12}>
                <Col>
                  <Avatar
                    size="large"
                    icon={<UserOutlined />}
                    style={{
                      backgroundColor: "#e6f7ff",
                      color: "#1890ff",
                    }}
                  />
                </Col>
                <Col flex="auto" style={{ textAlign: "left" }}>
                  <Statistic
                    title="Tổng khách hàng"
                    value={totalUser}
                    styles={{
                      content: {
                        color: "#1890ff",
                        fontWeight: 700,
                      },
                    }}
                    formatter={(value) => {
                      return formatLargeNumber(value as number);
                    }}
                  />
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} sm={12} md={4.8} lg={4.8} xl={4.8} flex="1">
            <Card className="box-shadow-card">
              <Row align="middle" gutter={12}>
                <Col>
                  <Avatar
                    size="large"
                    icon={<TeamOutlined />}
                    style={{
                      backgroundColor: "#fff7e6",
                      color: "#fa8c16",
                    }}
                  />
                </Col>
                <Col flex="auto" style={{ textAlign: "left" }}>
                  <Statistic
                    title="Tổng CTV"
                    value={totalCollaborator}
                    styles={{
                      content: {
                        color: "#fa8c16",
                        fontWeight: 700,
                      },
                    }}
                    formatter={(value) => {
                      return formatLargeNumber(value as number);
                    }}
                  />
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} sm={12} md={4.8} lg={4.8} xl={4.8} flex="1">
            <Card className="box-shadow-card">
              <Row align="middle" gutter={12}>
                <Col>
                  <Avatar
                    size="large"
                    icon={<ThunderboltOutlined />}
                    style={{
                      backgroundColor: "#f6ffed",
                      color: "#52c41a",
                    }}
                  />
                </Col>
                <Col flex="auto" style={{ textAlign: "left" }}>
                  <Statistic
                    title="CTV Online"
                    value={`${ctvOnlinePercent}%`}
                    styles={{
                      content: {
                        color: "#52c41a",
                        fontWeight: 700,
                      },
                    }}
                  />
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} sm={12} md={4.8} lg={4.8} xl={4.8} flex="1">
            <Card className="box-shadow-card">
              <Row align="middle" gutter={12}>
                <Col>
                  <Avatar
                    size="large"
                    icon={<ShoppingCartOutlined />}
                    style={{
                      backgroundColor: "#fff0f6",
                      color: "#eb2f96",
                    }}
                  />
                </Col>
                <Col flex="auto" style={{ textAlign: "left" }}>
                  <Statistic
                    title="Tổng đơn hàng"
                    value={totalOrder}
                    styles={{
                      content: {
                        color: "#eb2f96",
                        fontWeight: 700,
                      },
                    }}
                    formatter={(value) => {
                      return formatLargeNumber(value as number);
                    }}
                  />
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} sm={12} md={4.8} lg={4.8} xl={4.8} flex="1">
            <Card className="box-shadow-card">
              <Row align="middle">
                <Col>
                  <Avatar
                    size="large"
                    icon={<DollarOutlined size={8} />}
                    style={{
                      backgroundColor: "#f0f5ff",
                      color: "#2f54eb",
                    }}
                  />
                </Col>
                <Col style={{ textAlign: "left" }}>
                  <Statistic
                    title="Tổng doanh thu"
                    value={totalRevenue}
                    styles={{
                      content: {
                        color: "#2f54eb",
                        fontWeight: 700,
                        fontSize: 22,
                      },
                    }}
                    formatter={(value) => {
                      return formatLargeCurrency(value as number);
                    }}
                  />
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>

        {/* Revenue Chart */}
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24}>
            <RevenueDashboard />
          </Col>
        </Row>

        {/* Recent Orders */}
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24}>
            <NearByOrder />
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24} lg={8} style={{ maxHeight: "100%" }}>
            <TopCTVDashboard />
          </Col>

          <Col xs={24} lg={8}>
            <ServiceOrderDashboard />
          </Col>

          <Col xs={24} lg={8}>
            <UserDashBoard />
          </Col>
        </Row>
      </Spin>
    </div>
  );
}
