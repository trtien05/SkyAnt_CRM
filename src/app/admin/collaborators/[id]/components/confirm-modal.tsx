import { Modal } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { ReactNode, FC, useState } from "react";

export interface ConfirmModalConfig {
    title?: string;
    content?: ReactNode;
    okText?: string;
    cancelText?: string;
    onOk: () => void | Promise<void>;
    onCancel?: () => void;
    width?: number;
    centered?: boolean;
    okType?: "primary" | "danger" | "default";
    icon?: ReactNode;
}

interface ConfirmModalProps extends ConfirmModalConfig {
    open: boolean;
    onClose: () => void;
}

export const ConfirmModal: FC<ConfirmModalProps> = ({
    open,
    onClose,
    title = "Xác nhận",
    content,
    okText = "Xác nhận",
    cancelText = "Hủy",
    onOk,
    onCancel,
    width = 500,
    centered = true,
    okType = "primary",
    icon = <ExclamationCircleOutlined />,
}) => {
    const [loading, setLoading] = useState(false);

    const handleOk = async () => {
        setLoading(true);
        try {
            await onOk();
            onClose();
        } catch (error) {
            console.error('Error in modal confirm:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        onCancel?.();
        onClose();
    };

    return (
        <Modal
            title={
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {icon}
                    <span>{title}</span>
                </div>
            }
            open={open}
            onOk={handleOk}
            onCancel={handleCancel}
            okText={okText}
            cancelText={cancelText}
            okButtonProps={{
                danger: okType === "danger",
                type: okType === "danger" ? "default" : okType,
                loading,
            }}
            cancelButtonProps={{
                disabled: loading,
            }}
            width={width}
            centered={centered}
            closable={!loading}
            maskClosable={!loading}
        >
            {content}
        </Modal>
    );
};
