"use client";

import {
  Table,
  Input,
  Avatar,
  Rate,
  Select,
  Button,
  Card,
  Spin,
} from "antd";

import { UserOutlined, EyeOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";

import { PAGE_SIZE } from "@/common/page-size";
import { Collaborator } from "@/type/user/collaborator/collaborator";

import { ServiceCategory } from "@/type/services/service-category";
import { Area } from "@/type/area/area";
import { useCollaboratorContext } from "../provider/collaborator-provider";
import { useCollaboratorList } from "../hooks/use-collaborator-list";
import Loading from "@/components/Loading";
import gcsLoader from "../../../../../gcsLoader";

function getColumns(
  handleSearchNameChange: (v: string) => void,
  isSearching: boolean,
  searchAreas: string[],
  setSearchAreas: (v: string[]) => void,

  searchServices: string[],
  setSearchServices: (v: string[]) => void,
  statusFilter: string,
  setStatusFilter: (v: string) => void,
  router: ReturnType<typeof useRouter>,
  serviceCategories: ServiceCategory[],
  areas: Area[]
) {
  return [
    {
      title: <div style={{ textAlign: "center" }}>STT</div>,
      dataIndex: "stt",
      key: "stt",
      render: (_: unknown, __: Collaborator, index: number) => (
        <div style={{ textAlign: "center" }}>{index + 1}</div>
      ),
      width: 60,
    },

    {
      title: (
        <div style={{ textAlign: "center" }}>
          Cộng tác viên
          <br />
          <Input
            placeholder="Search name/phone"
            allowClear
            onChange={(e) => handleSearchNameChange(e.target.value)}
            size="small"
            style={{ marginTop: 8, width: 180, marginLeft: 8 }}
            suffix={isSearching && <Spin size="small" />}
          />
        </div>
      ),
      key: "collaborator",
      width: 280,
      render: (_: unknown, record: Collaborator) => (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 12px",
            borderRadius: 8,
          }}
        >
          <Avatar
            size={50}
            src={
              record.userId.image ? record.userId.image : undefined
            }
            icon={<UserOutlined />}
            style={{
              flexShrink: 0,
              border: "2px solid #f0f0f0",
            }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontWeight: 500,
                fontSize: "14px",
                marginBottom: 4,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {record.userId.fullName}
            </div>

            <div
              style={{
                color: "#888",
                fontSize: "12px",
                marginBottom: 4,
              }}
            >
              SĐT: {record.userId.phone}
            </div>
            <div style={{ color: "#888", fontSize: "12px" }}>
              Ngày đào tạo:{" "}
              {record.trainingAt
                ? dayjs(record.trainingAt).format("DD/MM/YYYY")
                : "Chưa có"}
            </div>
            <div style={{ color: "#888", fontSize: "12px" }}>
              Ngày kích hoạt:{" "}
              {record.activeAt
                ? dayjs(record.activeAt).format("DD/MM/YYYY")
                : "Chưa có"}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Rate
                disabled
                value={record.commissionRate}
                style={{ fontSize: "12px" }}
              />
              <span
                style={{
                  fontSize: "12px",
                  color: "#666",
                  fontWeight: 500,
                }}
              >
                {record.commissionRate}
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: (
        <div style={{ textAlign: "center" }}>
          Khu vực
          <br />
          <Select
            mode="multiple"
            placeholder="Filter areas"
            allowClear
            value={searchAreas}
            onChange={setSearchAreas}
            size="small"
            style={{ marginTop: 8, width: 180, marginLeft: 8 }}
            options={areas.map((area) => ({
              label: ` ${area.code} (${area.ward ? area.ward + " - " : ""}${area.city})`,
              value: area._id,
            }))}
            maxTagCount="responsive"
            showSearch
            filterOption={(input, option) =>
              (option?.label ?? "")
                .toLowerCase()
                .includes(input.toLowerCase())
            }
          />
        </div>
      ),
      dataIndex: "areas",
      key: "areas",
      render: (
        areas: {
          _id: string;
          ward: string;
          city: string;
          code: string;
        }[]
      ) => (
        <div
          style={{
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {areas &&
            Array.isArray(areas) &&
            areas?.map((a) => `(${a.code})`).join(", ")}
        </div>
      ),
    },
    {
      title: (
        <div style={{ textAlign: "center" }}>
          Dịch vụ đăng ký
          <br />
          <Select
            mode="multiple"
            placeholder="Filter services"
            allowClear
            value={searchServices}
            onChange={setSearchServices}
            size="small"
            style={{ marginTop: 8, width: 160, marginLeft: 8 }}
            options={serviceCategories.map((service) => ({
              label: service.name,
              value: service._id,
            }))}
            maxTagCount="responsive"
            showSearch
            filterOption={(input, option) =>
              (option?.label ?? "")
                .toLowerCase()
                .includes(input.toLowerCase())
            }
          />
        </div>
      ),
      dataIndex: "serviceCategory",
      render: (services: ServiceCategory[]) => (
        <div>{services?.map((s) => s.name).join(", ")}</div>
      ),
    },
    {
      title: <div style={{ textAlign: "center" }}>Ngày đào tạo</div>,
      dataIndex: "trainingAt",
      key: "trainingAt",
      render: (date: string) => {
        return date ? dayjs(date).format("DD/MM/YYYY HH:mm:ss") : "";
      },
    },
    {
      title: (
        <div style={{ textAlign: "center" }}>Lý lịch tư pháp</div>
      ),
      dataIndex: "criminalRecord",
      key: "criminalRecord",
      render: (url: string) =>
        url ? (
          <a
            href={gcsLoader({ src: url })}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button icon={<EyeOutlined />}>Xem file</Button>
          </a>
        ) : null,
    },
    {
      title: (
        <div style={{ textAlign: "center" }}>
          Trạng thái
          <br />
          <Select
            placeholder="Lọc trạng thái"
            allowClear
            value={statusFilter || undefined}
            onChange={setStatusFilter}
            size="small"
            style={{ marginTop: 8, width: 140 }}
            options={[
              { label: "Tất cả", value: "" },
              { label: "Chờ duyệt", value: "pending" },
              { label: "Đã duyệt", value: "approved" },
              { label: "Từ chối", value: "rejected" },
              { label: "Đã liên hệ", value: "contacted" },
              {
                label: "Đã cập nhật lý lịch tư pháp",
                value: "update-info",
              },
              { label: "Đã đào tạo", value: "trained" },
              { label: "Đang hoạt động", value: "active" },
              { label: "Ngừng hoạt động", value: "inactive" },
              { label: "Bị cấm", value: "banned" },
              { label: "Tạm ngưng", value: "suspended" },
            ]}
          />
        </div>
      ),
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        const statusMap: Record<
          string,
          { color: string; label: string }
        > = {
          pending: { color: "#ffc107", label: "Chờ duyệt" }, // Mới đăng ký đã có CCCD, Face
          approved: { color: "#28a745", label: "Đã duyệt" }, // Admin duyệt thông tin CCCD, Face
          rejected: { color: "#dc3545", label: "Từ chối" }, // Admin từ chối đăng ký
          contacted: { color: "#6f42c1", label: "Đã liên hệ" }, // Liên hệ để yêu cầu bổ sung thông tin (Lý lịch tư pháp), hẹn lịch đào tạo
          "update-info": {
            color: "#007bff",
            label: "Đã cập nhật lý lịch tư pháp",
          }, // Cập nhật thông tin lý lịch tư pháp
          trained: { color: "#17a2b8", label: "Đã đào tạo" }, // Đã hoàn thành đào tạo
          active: { color: "#198754", label: "Đang hoạt động" }, // Kích hoạt
          inactive: { color: "#6c757d", label: "Ngừng hoạt động" }, // Không hoạt động
          banned: { color: "#343a40", label: "Bị cấm" }, // Bị cấm
          suspended: { color: "#fd7e14", label: "Tạm ngưng" }, // Tạm ngưng
        };
        const s = statusMap[status] || {
          color: "#d9d9d9",
          label: status,
        };

        return (
          <div style={{ textAlign: "center" }}>
            <span
              style={{
                display: "inline-block",
                padding: "4px 12px",
                borderRadius: 20,
                backgroundColor: s.color,
                color: "#fff",
                fontWeight: 500,
                fontSize: 12,
                minWidth: 100,
                textTransform: "capitalize",
              }}
            >
              {s.label}
            </span>
          </div>
        );
      },
    },
    {
      title: "",
      key: "action",
      width: 50,
      render: (_: unknown, record: Collaborator) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() =>
            router.push(`/admin/collaborators/${record._id}`)
          }
          style={{
            padding: 0,
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          Chi tiết
        </Button>
      ),
    },
  ];
}

const onChange = () => {};

export default function CollaboratorList() {
  const router = useRouter();
  const {
    dataFilter,
    handleSearchNameChange,
    isSearching,
    page,
    setPage,
    searchAreas,
    setSearchAreas,
    searchServices,
    setSearchServices,
    statusFilter,
    setStatusFilter,
  } = useCollaboratorContext();

  const { loading: listLoading, data } = useCollaboratorList();

  if (listLoading) {
    return <Loading />;
  }

  return (
    <Card
      style={{
        padding: 16,
        backgroundColor: "#fff",
        borderRadius: 8,
      }}
    >
      <Table<Collaborator>
        id="_id"
        rowKey="code"
        size="small"
        pagination={{
          current: page,
          onChange: (page) => setPage(page),
          pageSize: PAGE_SIZE,
          total: data?.pagination?.total || 0,
          placement: ["bottomCenter"],
        }}
        columns={getColumns(
          handleSearchNameChange,
          isSearching,
          searchAreas,
          setSearchAreas,

          searchServices,
          setSearchServices,
          statusFilter,
          setStatusFilter,
          router,
          dataFilter.services,
          dataFilter.areas
        )}
        dataSource={data?.data}
        onChange={onChange}
        showSorterTooltip={{ target: "sorter-icon" }}
        rowClassName={(record, index) =>
          index % 2 === 0 ? "table-row-light" : "table-row-dark"
        }
      />
    </Card>
  );
}
