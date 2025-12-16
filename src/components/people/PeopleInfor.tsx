import {
  Avatar,
  Button,
  Card,
  Space,
  Typography,
  Tag,
  Divider,
} from "antd";
import { CalendarOutlined, EditOutlined } from "@ant-design/icons";

import { useRouter } from "next/navigation";
import { PeopleInfoType } from "@/type/user/people-info";
import UpdatePeople from "./UpdatePeople";
import { useState } from "react";
import { User } from "@/type/user/user";

interface props {
  userInfor: PeopleInfoType;
  refetch: () => void;
}

export default function PeopleInfor({ userInfor, refetch }: props) {
  const router = useRouter();
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  if (!userInfor) {
    if (typeof window !== "undefined") {
      router.push("/admin");
    }
    return (
      <Card
        style={{
          borderRadius: 16,
          boxShadow: "0 6px 30px rgba(0,0,0,0.06)",
          maxWidth: 360,
        }}
      >
        <Typography.Title level={5} style={{ margin: 0 }}>
          Không có thông tin người dùng
        </Typography.Title>
        <Typography.Text type="secondary">
          Vui lòng chọn người dùng khác.
        </Typography.Text>
        <div style={{ marginTop: 12 }}>
          <Button onClick={() => router.push("/admin")}>
            Quay lại
          </Button>
        </div>
      </Card>
    );
  }

  const { code, ...user } = userInfor;

  return (
    <>
      <div
        style={{
          borderRadius: 16,
          boxShadow: "0 10px 40px rgba(16,24,40,0.08)",
          padding: 0,
          width: "100%",
          border: "1px solid rgba(0,0,0,0.04)",
          backgroundColor: "#fff",
          transition: "transform .18s ease",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            background: "linear-gradient(90deg,#ffd6c8,#ffd2e0)",
            borderRadius: "16px 16px 0 0",
            height: 96,
            display: "flex",
            alignItems: "flex-end",
            padding: 16,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{ marginLeft: "auto", color: "rgba(0,0,0,0.45)" }}
          >
            <Tag color="geekblue">Khách hàng</Tag>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: -44,
          }}
        >
          <Avatar
            src={userInfor?.image || "/empty-img.png"}
            size={88}
            style={{ border: "4px solid #fff", background: "#fff" }}
          />
          <Space
            orientation="vertical"
            align="center"
            style={{ marginTop: 12 }}
          >
            <Typography.Title level={4} style={{ margin: 0 }}>
              {userInfor?.fullName || "Chưa có tên"}
            </Typography.Title>
            <div>
              <Typography.Text type="secondary">
                SĐT:{" "}
              </Typography.Text>
              <Typography.Text strong>
                {userInfor?.phone || "Chưa cập nhật"}
              </Typography.Text>
            </div>
          </Space>
        </div>
        <div style={{ padding: 20 }}>
          <div style={{ display: "flex", gap: 12, marginBottom: 8 }}>
            <div style={{ flex: 1 }}>
              <Typography.Text type="secondary">
                Mã số
              </Typography.Text>
              <div style={{ fontWeight: 600 }}>
                <Tag color="blue">{code ?? "—"}</Tag>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <Typography.Text type="secondary">Tuổi</Typography.Text>
              <div style={{ fontWeight: 600 }}>
                {userInfor?.age ?? "—"}
              </div>
            </div>
          </div>
          <Divider style={{ margin: "8px 0" }} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              rowGap: 8,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Typography.Text type="secondary">
                Giới tính
              </Typography.Text>
              <div>
                {userInfor?.gender === 1
                  ? "Nam"
                  : userInfor?.gender === 2
                    ? "Nữ"
                    : "Khác"}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Typography.Text type="secondary">
                Mã giới thiệu
              </Typography.Text>
              <div>{userInfor?.referralCode || "Chưa cập nhật"}</div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Typography.Text type="secondary">
                Ngày sinh
              </Typography.Text>
              <div>
                {userInfor?.birthDate
                  ? new Date(userInfor.birthDate).toLocaleDateString()
                  : "Chưa cập nhật"}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Typography.Text type="secondary">
                Địa chỉ
              </Typography.Text>
              <div>
                {userInfor?.addressIds?.[0]?.address ||
                  "Chưa cập nhật"}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography.Text type="secondary">
                Ngày tạo
              </Typography.Text>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <CalendarOutlined />
                <div>
                  {userInfor?.createdAt
                    ? new Date(
                        userInfor.createdAt
                      ).toLocaleDateString()
                    : "—"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <Button
          icon={<EditOutlined />}
          type="default"
          onClick={() => setIsUpdateModalOpen(true)}
          className="edit-button"
          style={{ width: "100%" }}
        >
          Chỉnh sửa
        </Button>
      </div>
      {/* Update Modal */}
      <UpdatePeople
        open={isUpdateModalOpen}
        setOpen={setIsUpdateModalOpen}
        user={user as User}
        updateSuccess={refetch}
      />
    </>
  );
}
