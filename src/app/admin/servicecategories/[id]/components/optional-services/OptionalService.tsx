
import { Button, Card, Form, Input, InputNumber, Modal, Space, Switch, Table, Typography, Select } from "antd";

import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    ToolOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { OptionalService, UpdateOptionalService } from "@/type/services/optional";
import { notify } from "@/components/Notification";
import { useOptionalServices } from "../../hooks/optional-service/use-optional-serivces";
import { useUpdateOptionalService } from "../../hooks/optional-service/use-update-optional-service";
import { useCreateOptionalService } from "../../hooks/optional-service/use-create-optional-service";
import { useToggleOptionAvailability } from "../../hooks/optional-service/use-toggle-option-availability";
import { useToggleOptionEnable } from "../../hooks/optional-service/use-toggle-option-enable";
import { useDeleteOptionalService } from "../../hooks/optional-service/use-delete-optional-service";

const { TextArea } = Input;


interface OptionalServiceProps {
    serviceId: string;
}
const { Text } = Typography;

export default function OptionalServiceComponent({ serviceId }: OptionalServiceProps) {
    const [form] = Form.useForm();
    const [modalOpen, setModalOpen] = useState(false);
    const [editingOption, setEditingOption] = useState<OptionalService | null>(null);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [optionToDelete, setOptionToDelete] = useState<string | null>(null);

    const { loading, optionalServices } = useOptionalServices(serviceId);
    const handleAddOption = () => {
        setEditingOption(null);
        form.resetFields();
        setModalOpen(true);
    };

    const handleEditOption = (option: OptionalService) => {
        setEditingOption(option);
        form.setFieldsValue(option);
        setModalOpen(true);
    };

    const handleDeleteOption = (option: OptionalService) => {
        setOptionToDelete(option._id);
        setDeleteModalOpen(true);
    };

    const deleteOptionalService = useDeleteOptionalService(serviceId);
    const confirmDeleteOption = async () => {
        if (!optionToDelete) return;
        try {
            await deleteOptionalService.mutateAsync(optionToDelete);
        } finally {
            setDeleteModalOpen(false);
            setOptionToDelete(null);
        }
    };

    const updateMutation = useUpdateOptionalService(serviceId);
    const createMutation = useCreateOptionalService(serviceId);
    const handleOptionSubmit = async (values: UpdateOptionalService) => {
        try {
            if (editingOption) {
                await updateMutation.mutateAsync({ _id: editingOption._id, values }); // Use update mutation hook
            } else {
                await createMutation.mutateAsync({ ...values });
            }
        } catch (error) {
            console.error('Error submitting option:', error);
            notify({
                type: 'error',
                message: 'Thông báo',
                description: `Có lỗi xảy ra khi ${editingOption ? 'cập nhật' : 'thêm'} tuỳ chọn!`,
            });
        } finally {
            setModalOpen(false);
            form.resetFields();
            setEditingOption(null);
        }
    };


    const toggleAvailabilityMutation = useToggleOptionAvailability(serviceId);
    const toggleOptionAvailability = async (optionalService: OptionalService) => {
        try {
            await toggleAvailabilityMutation.mutateAsync({
                optionalService
            });
        } catch (error) {
            console.error('Error toggling status:', error);
            notify({
                type: 'error',
                message: 'Thông báo',
                description: 'Có lỗi xảy ra khi cập nhật trạng thái!',
            });
        }
    };

    const toggleOptionEnableMutation = useToggleOptionEnable(serviceId);
    const toggleOptionEnable = async (optionalService: OptionalService) => {
        try {
            await toggleOptionEnableMutation.mutateAsync({
                optionalService
            });
        } catch (error) {
            console.error('Error toggling enable:', error);
        }
    };


    const optionColumns = [
        {
            title: 'Tên tuỳ chọn',
            dataIndex: 'name',
            key: 'name',
            render: (text: string, record: OptionalService) => (
                <div>
                    <Text strong>{text}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                        {record.description || 'Không có mô tả'}
                    </Text>
                </div>
            )
        },
        {
            title: 'Loại',
            dataIndex: 'type',
            key: 'type',
            render: (type: 'equipment' | 'activity') => (
                <span>
                    {type === 'equipment' ? 'Thiết bị' : 'Hoạt động'}
                </span>
            ),
            width: 100
        },
        {
            title: 'Thời gian (phút)',
            dataIndex: 'durationMinutes',
            key: 'durationMinutes',
            render: (duration: number) => (
                <Text strong style={{ color: '#52c41a' }}>
                    {duration?.toLocaleString() || '0'} phút
                </Text>
            ),
            width: 120
        },
        {
            title: 'Giá (VNĐ)',
            dataIndex: 'price',
            key: 'price',
            render: (price: number) => (
                <Text strong style={{ color: '#52c41a' }}>
                    {price?.toLocaleString('vi-VN') || '0'} VNĐ
                </Text>
            ),
            width: 120
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status: boolean, record: OptionalService) => (
                <Switch
                    checked={status}
                    onChange={() => toggleOptionAvailability(record)}
                />
            ),
            width: 120
        },
        {
            title: 'Được chọn sẵn',
            dataIndex: 'enable',
            key: 'enable',
            render: (enable: boolean, record: OptionalService) => (
                <Switch
                    checked={enable}
                    onChange={() => toggleOptionEnable(record)}
                />
            ),
            width: 120
        },
        {
            title: 'Hành động',
            key: 'actions',
            render: (_: unknown, record: OptionalService) => (
                <Space>
                    <Button
                        type="text"
                        icon={<EditOutlined />}
                        onClick={() => handleEditOption(record)}
                        size="small"
                    />
                    <Button
                        type="text"
                        icon={<DeleteOutlined />}
                        onClick={() => handleDeleteOption(record)}
                        size="small"
                        danger
                    />
                </Space>
            ),
            width: 100
        }
    ];

    return (
        <>
            <Card
                title={
                    <Space>
                        <ToolOutlined />
                        <span>Tuỳ chọn dịch vụ</span>
                    </Space>
                }
                extra={
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={handleAddOption}
                    >
                        Thêm tuỳ chọn
                    </Button>
                }
            >
                <Table
                    dataSource={optionalServices || []}
                    columns={optionColumns}
                    rowKey="_id"
                    size="small"
                    pagination={false}
                    loading={loading}
                    locale={{ emptyText: 'Chưa có tuỳ chọn nào' }}
                />
            </Card>

            {/* Optional Service Modal */}
            <Modal
                title={editingOption ? 'Chỉnh sửa tuỳ chọn' : 'Thêm tuỳ chọn mới'}
                open={modalOpen}
                onCancel={() => (!updateMutation.isPending || !createMutation.isPending) && setModalOpen(false)}
                footer={null}
                width={600}
                closable={!updateMutation.isPending || !createMutation.isPending}
                maskClosable={!updateMutation.isPending || !createMutation.isPending}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleOptionSubmit}
                >
                    <Form.Item
                        label="Tên tuỳ chọn"
                        name="name"
                        rules={[{ required: true, message: 'Vui lòng nhập tên tuỳ chọn!' }]}
                    >
                        <Input placeholder="Nhập tên tuỳ chọn" />
                    </Form.Item>
                    <Form.Item
                        label="Giá (VNĐ)"
                        name="price"
                        rules={[{ required: true, message: 'Vui lòng nhập giá!' }]}
                    >
                        <InputNumber
                            style={{ width: '100%' }}
                            formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Mô tả"
                        name="description"
                        rules={[{ required: true, message: 'Vui lòng nhập mô tả!' }]}
                    >
                        <TextArea
                            rows={3}
                            placeholder="Mô tả về tuỳ chọn..."
                        />
                    </Form.Item>

                    <Form.Item
                        label="Thời gian thực hiện (phút)"
                        name="durationMinutes"
                        rules={[{ required: true, message: 'Vui lòng nhập thời gian!' }]}
                    >
                        <InputNumber
                            style={{ width: '100%' }}
                            min={0}
                            step={15}
                            placeholder="Nhập thời gian (phút)"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Loại tuỳ chọn"
                        name="type"
                        rules={[{ required: true, message: 'Vui lòng chọn loại tuỳ chọn!' }]}
                    >
                        <Select placeholder="Chọn loại tuỳ chọn">
                            <Select.Option value="equipment">Thiết bị</Select.Option>
                            <Select.Option value="activity">Hoạt động</Select.Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Hiển thị trên app?"
                        name="status"
                        valuePropName="checked"
                        initialValue={true}
                    >
                        <Switch checkedChildren="Hoạt động" unCheckedChildren="Ngừng" />
                    </Form.Item>

                    <Form.Item
                        label="Được chọn sẵn?"
                        name="enable"
                        valuePropName="checked"
                        initialValue={false}
                    >
                        <Switch checkedChildren="Có" unCheckedChildren="Không" />
                    </Form.Item>

                    <Form.Item>
                        <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
                            <Button
                                onClick={() => {
                                    setModalOpen(false);
                                    form.resetFields();
                                }}
                                disabled={updateMutation.isPending || createMutation.isPending}
                            >
                                Hủy
                            </Button>
                            <Button type="primary" htmlType="submit" loading={updateMutation.isPending || createMutation.isPending}>
                                {editingOption ? 'Cập nhật' : 'Thêm mới'}
                            </Button>
                        </Space>
                    </Form.Item>
                </Form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                title="Xác nhận xóa"
                open={deleteModalOpen}
                onOk={confirmDeleteOption}
                onCancel={() => {
                    setDeleteModalOpen(false);
                    setOptionToDelete(null);
                }}
                okText="Xóa"
                cancelText="Hủy"
                okType="danger"
            >
                <p>Bạn có chắc chắn muốn xóa tuỳ chọn này?</p>
            </Modal>
        </>
    );

}