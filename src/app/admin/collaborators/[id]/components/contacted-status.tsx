import { notify } from "@/components/Notification";
import { Upload, Button, Card, Typography, Row, Col, Modal } from "antd";
import { UploadOutlined, EyeOutlined, DeleteOutlined, FilePdfOutlined } from "@ant-design/icons";
import type { UploadProps } from "antd";
import { FC, useState } from "react";
import { useStatusChangeToCriminalRecord } from "../hooks/use-status-change-to-criminal-record";
import { ConfirmModal } from "./confirm-modal";

const { Title, Text } = Typography;

interface ContactedStatusProps {
    _id: string;
}

const ContactedStatus: FC<ContactedStatusProps> = ({ _id }) => {
    const [file, setFile] = useState<File | null>(null);
    const [fileUrl, setFileUrl] = useState<string>("");
    const [previewOpen, setPreviewOpen] = useState(false);
    const [openModal, setOpenModal] = useState(false);

    const { isPending: submitting, mutate: handleUpdateCriminalRecord } = useStatusChangeToCriminalRecord();

    /**
     * Validate PDF file before upload
     */
    const validatePdfFile = (file: File): boolean => {
        const isPdf = file.type === "application/pdf";
        const isValidSize = file.size <= 10 * 1024 * 1024; // 10MB

        if (!isPdf) {
            notify({ type: "error", message: "Chỉ cho phép tải lên file PDF!" });
            return false;
        }

        if (!isValidSize) {
            notify({ type: "error", message: "Kích thước file không được vượt quá 10MB!" });
            return false;
        }

        return true;
    };

    /**
     * Handle file selection (local preview)
     */
    const handleFileSelect = (file: File): void => {
        setFile(file);

        // Create URL for preview
        const url = URL.createObjectURL(file);
        setFileUrl(url);

        notify({ type: 'success', message: 'Đã chọn file thành công!' });
    };

    /**
     * Handle submit file to server
     */


    /**
     * Handle file preview
     */
    const handlePreview = (): void => {
        if (fileUrl) {
            setPreviewOpen(true);
        }
    };

    /**
     * Handle file removal
     */
    const handleRemove = (): void => {
        if (fileUrl) {
            URL.revokeObjectURL(fileUrl);
        }
        setFile(null);
        setFileUrl("");
        notify({ type: 'success', message: 'Đã xóa file!' });
    };

    /**
     * Close preview modal
     */
    const handleClosePreview = (): void => {
        setPreviewOpen(false);
    };

    /**
     * Format file size for display
     */
    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    const beforeUpload: UploadProps["beforeUpload"] = (file) => {
        const isValid = validatePdfFile(file);
        if (isValid) {
            handleFileSelect(file);
        }
        return false; // Prevent automatic upload
    };

    return (
        <Card
            title={
                <Title level={4} style={{ margin: 0 }}>
                    <FilePdfOutlined style={{ marginRight: 8, color: '#ff4d4f' }} />
                    Cập nhật lý lịch tư pháp
                </Title>
            }
            style={{ marginTop: 16 }}
        >
            <Row gutter={[16, 16]}>
                <Col span={24}>
                    <Text type="secondary">
                        Tải lên file lý lịch tư pháp (định dạng PDF, tối đa 10MB)
                    </Text>
                </Col>

                <Col span={24}>
                    {!file ? (
                        <Upload
                            accept=".pdf,application/pdf"
                            showUploadList={false}
                            beforeUpload={beforeUpload}
                            disabled={submitting}
                        >
                            <Button
                                icon={<UploadOutlined />}
                                type="dashed"
                                block
                                size="large"
                                style={{ height: 120 }}
                            >
                                Nhấn để chọn file PDF
                            </Button>
                        </Upload>
                    ) : (
                        <Card
                            size="small"
                            style={{
                                border: '1px solid #d9d9d9',
                                borderRadius: 8,
                                backgroundColor: '#fafafa'
                            }}
                        >
                            <Row align="middle" gutter={16}>
                                <Col flex="none">
                                    <FilePdfOutlined
                                        style={{
                                            fontSize: 40,
                                            color: '#ff4d4f'
                                        }}
                                    />
                                </Col>
                                <Col flex="auto">
                                    <div>
                                        <Text strong>{file.name}</Text>
                                    </div>
                                    <div>
                                        <Text type="secondary" style={{ fontSize: 12 }}>
                                            {formatFileSize(file.size)}
                                        </Text>
                                    </div>
                                </Col>
                                <Col flex="none">
                                    <Button
                                        icon={<EyeOutlined />}
                                        onClick={handlePreview}
                                        style={{ marginRight: 8 }}
                                    >
                                        Xem
                                    </Button>
                                    <Button
                                        icon={<DeleteOutlined />}
                                        danger
                                        onClick={handleRemove}
                                    >
                                        Xóa
                                    </Button>
                                </Col>
                            </Row>
                        </Card>
                    )}
                </Col>

                {/* Submit Button */}
                {file && (
                    <Col span={24}>
                        <Button
                            type="primary"
                            size="large"
                            block
                            loading={submitting}
                            onClick={() => setOpenModal(true)}
                            icon={<UploadOutlined />}
                        >
                            {submitting ? 'Đang gửi...' : 'Gửi lý lịch tư pháp'}
                        </Button>
                    </Col>
                )}
            </Row>

            {/* PDF Preview Modal */}
            <Modal
                title="Xem trước lý lịch tư pháp"
                open={previewOpen}
                onCancel={handleClosePreview}
                footer={[
                    <Button key="close" onClick={handleClosePreview}>
                        Đóng
                    </Button>
                ]}
                width="90%"
                style={{ top: 20 }}
                styles={{ body: { height: 'calc(100vh - 200px)', padding: 0 } }}
            >
                {fileUrl && (
                    <iframe
                        src={fileUrl}
                        style={{
                            width: '100%',
                            height: '100%',
                            border: 'none'
                        }}
                        title="PDF Preview"
                    />
                )}
            </Modal>
            <ConfirmModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                title="Xác nhận"
                content={`Vui lòng kiểm tra lý lịch tư pháp của đối tác kĩ trước khi xác nhận.`}
                onOk={() => handleUpdateCriminalRecord({ _id, file: file! })}
            />
        </Card>
    );
};

export default ContactedStatus;