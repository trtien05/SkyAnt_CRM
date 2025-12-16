import { Button, DatePicker } from "antd";
import { useStatusChangeToContacted } from "../hooks/use-status-change-to-contacted";
import { useState } from "react";
import dayjs from "dayjs";
import { ConfirmModal } from "./confirm-modal";

export default function ApprovedStatus({ _id, code, fullName, phone }: { _id: string, code: string, fullName: string, phone: string }) {

    const [date, setDate] = useState<string>();
    const { loading, statusChangeToContacted: handleSetToContacted } = useStatusChangeToContacted();
    const [openModal, setOpenModal] = useState(false);



    return (
        <div
            style={{
                maxWidth: 400,
                margin: "0 auto",
                padding: 24,
                background: "#fff",
                borderRadius: 8,
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
        >
            <div style={{ marginBottom: 24, textAlign: "center" }}>
                <h3 style={{ marginBottom: 24, textAlign: "center", font: 'bold', fontWeight: 'bold' }}>Thông tin cộng tác viên</h3>
                <span style={{ marginBottom: 24, textAlign: "center" }}>
                    Quản trị viên vui lòng liên hệ để xác nhận thời gian nộp &quot;lý lịch tư pháp&quot; và &quot;đào tạo&quot;
                </span>
            </div>
            <div style={{ marginBottom: 12 }}>
                <strong>Mã số:</strong> <span style={{ float: "right" }}>{code}</span>
            </div>
            <div style={{ marginBottom: 12 }}>
                <strong>Họ tên:</strong> <span style={{ float: "right" }}>{fullName}</span>
            </div>
            <div style={{ marginBottom: 24 }}>
                <strong>Số điện thoại:</strong> <span style={{ float: "right" }}>{phone}</span>
            </div>
            <DatePicker
                showTime
                onChange={(_, dateString) => {
                    if (typeof dateString === "string") {
                        // Format to ISO string for backend
                        const isoString = dayjs(dateString, "DD/MM/YYYY HH:mm:ss").toISOString();
                        setDate(isoString);
                    } else {
                        setDate(undefined);
                    }
                }}
                style={{ width: "100%", marginBottom: 16 }}
                placeholder="Chọn ngày và giờ đào tạo"
                format="DD/MM/YYYY HH:mm:ss"
                disabled={loading}
                // Only allow dates >= now
                disabledDate={current => current && current < dayjs().startOf('day')}
            />
            <Button
                type="primary"
                block
                onClick={() => setOpenModal(true)}
                disabled={!date || loading}
                loading={loading}
            >
                {loading ? "Đang cập nhật..." : "Cập nhật"}
            </Button>
            <ConfirmModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                title="Xác nhận"
                content={`Xác nhận thời gian đào tạo và nộp lý lịch tư pháp vào ${date ? dayjs(date).format("DD/MM/YYYY HH:mm:ss") : ""} cho cộng tác viên ${fullName} - ${phone}?`}
                onOk={() => handleSetToContacted({ _id, trainingAt: date || '' })}
            />
        </div>
    );
}