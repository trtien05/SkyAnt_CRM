import { Button } from "antd";
import { useStatusAction } from "../hooks/use-base-status-change";
import { ConfirmModal } from "./confirm-modal";
import { useState } from "react";


export default function UpdateInfoStatus({ _id }: { _id: string }) {

    const [openModal, setOpenModal] = useState(false);
    const { loading, handleStatusBaseChange } = useStatusAction();

    return (
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100%" }}>
            <Button
                loading={loading}
                onClick={() => setOpenModal(true)}
                size="large"
                style={{
                    minWidth: 280,
                    fontWeight: 500,
                    backgroundColor: '#FDDB00',
                    color: 'black',
                    transition: 'background 0.2s, color 0.2s',
                }}
                onMouseOver={e => {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#ffe066';
                    (e.currentTarget as HTMLButtonElement).style.color = '#222';
                }}
                onMouseOut={e => {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#FDDB00';
                    (e.currentTarget as HTMLButtonElement).style.color = 'black';
                }}
            >
                Chuyển trạng thái đối tác sang<span style={{ fontWeight: 'bold' }}> chờ đào tạo</span>
            </Button>
            <ConfirmModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                title="Xác nhận"
                content={`Xác nhận đã đào tạo cho cộng tác viên?`}
                onOk={() => handleStatusBaseChange({ id: _id, status: 'trained' })}
            />
        </div>
    );
}