import { Button } from "antd";
import { useStatusAction } from "../hooks/use-base-status-change";
import { useState } from "react";
import { ConfirmModal } from "./confirm-modal";



export default function TrainedStatus({ _id }: { _id: string }) {
    const { loading, handleStatusBaseChange } = useStatusAction();
    const [openModal, setOpenModal] = useState(false);

    return (
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%" }}>
            <Button
                type="primary"
                loading={loading}
                onClick={() => setOpenModal(true)}
                size="large"
                style={{
                    minWidth: 320,
                    fontWeight: 600,
                    borderRadius: 8,
                    boxShadow: "0 2px 8px rgba(24, 144, 255, 0.15)",
                    background: "linear-gradient(90deg, #1890ff 0%, #40a9ff 100%)",
                    letterSpacing: 0.5,
                }}
                icon={<span role="img" aria-label="check" style={{ marginRight: 8 }}>✅</span>}
            >
                Xác nhận đã đào tạo
                <span style={{ fontWeight: 700, marginLeft: 8, color: "#fff" }}>
                    {'→ Kích hoạt'}
                </span>
            </Button>
            <ConfirmModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                title="Xác nhận"
                content={`Kích hoạt tài khoản cho đối tác này?`}
                onOk={() => handleStatusBaseChange({ id: _id, status: 'active' })}
            />
        </div>
    );
}