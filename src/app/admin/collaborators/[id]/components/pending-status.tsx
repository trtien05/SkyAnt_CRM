import { Button } from "antd";
import Image from "next/image";
import { useStatusAction } from "../hooks/use-base-status-change";
import { useState } from "react";
import { ConfirmModal } from "./confirm-modal";

interface pendingStatusProps {
    _id: string;
    avatarUrl?: string;
    identifyFrontSideUrl?: string;
    identifyBackSideUrl?: string;
}

export default function PendingStatus({ _id, avatarUrl, identifyFrontSideUrl, identifyBackSideUrl }: pendingStatusProps) {

    const { loading, handleStatusBaseChange } = useStatusAction();
    const [openModal, setOpenModal] = useState(false);

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
                {/* Header */}
                <h3 style={{ textAlign: 'center', marginBottom: 0 }}>Trạng thái: Đang chờ duyệt</h3>

                {/* Avatar */}
                <div>

                    <Image
                        src={avatarUrl || "/empty-img.png"}
                        alt="Avatar"
                        width={200}
                        height={200}
                        style={{ maxWidth: 200, borderRadius: '50%' }}
                    />

                </div>

                {/* Identify Images */}
                <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
                    <Image
                        width={300}
                        height={200}
                        src={identifyFrontSideUrl || "/empty-img.png"}
                        alt="Mặt trước CMND"
                        style={{ maxWidth: 300 }}
                    />


                    <Image
                        width={300}
                        height={200}
                        src={identifyBackSideUrl || "/empty-img.png"}
                        alt="Mặt sau CMND"
                        style={{ maxWidth: 300 }}
                    />

                </div>

                {/* Button */}
                <Button
                    type="primary"
                    onClick={() => setOpenModal(true)}
                    loading={loading}
                    disabled={loading}
                    style={{ marginTop: 8, minWidth: 160 }}
                >
                    Duyệt yêu cầu
                </Button>
            </div>
            <ConfirmModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                title="Xác nhận"
                content={`Bạn có chắc chắn duyệt yêu cầu của cộng tác viên này không?`}
                onOk={() => handleStatusBaseChange({ id: _id, status: 'approved' })}
            />
        </div>
    );
}