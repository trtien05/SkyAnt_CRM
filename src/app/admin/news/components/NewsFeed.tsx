import { useState } from 'react';
import { Table, Tag, Space, Button, Popconfirm } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useNewsList } from "../hooks/useNewsList";
import { useRouter } from "next/navigation";
import Dayjs from "dayjs";
import Image from "next/image";
import { useDeleteNews } from "../hooks/use-delete-news";
import { News } from '../type/news';

export default function NewsFeed() {
    const router = useRouter();
    const { mutate: handleDeleteNews } = useDeleteNews();
    const { data, loading: listLoading } = useNewsList();

    // Trạng thái loading cho từng tin tức
    const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set());

    const columns = [
        {
            title: <span style={{}}>STT</span>,
            dataIndex: "stt",
            key: "stt",
            width: 60,
            align: "center" as const,
            render: (_: unknown, __: News, idx: number) => idx + 1,
        },
        {
            title: <span style={{}}>Tiêu đề</span>,
            dataIndex: "title",
            key: "title",
            render: (title: string, record: News) => (
                <div>
                    <div style={{ fontWeight: 600, marginBottom: 4, color: '#1890ff' }}>
                        {title}
                    </div>
                    <div style={{ color: '#888', fontSize: 12 }}>
                        Ngày tạo: {Dayjs(record.createdAt).format('DD/MM/YYYY')}
                    </div>
                    <div style={{ color: '#888', fontSize: 12 }}>
                        Từ: {Dayjs(record.publishedAt).format('DD/MM/YYYY HH:mm:ss')}
                    </div>
                    <div style={{ color: '#888', fontSize: 12 }}>
                        Đến: {Dayjs(record.expiresAt).format('DD/MM/YYYY HH:mm:ss')}
                    </div>
                </div>
            ),
            width: 250,
        },
        {
            title: <span style={{}}>Mô tả ngắn</span>,
            dataIndex: "shortDescription",
            key: "shortDescription",
            render: (shortDescription: string) => (
                <div style={{
                    maxWidth: 200,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    color: '#666'
                }}>
                    {shortDescription}
                </div>
            ),
            width: 220,
        },

        {
            title: <span style={{}}>Loại</span>,
            dataIndex: "category",
            key: "category",
            width: 100,
            render: (category: string) => {
                let color = '#108ee9';
                switch (category) {
                    case 'promotion': color = '#f50'; break;
                    case 'news': color = '#87d068'; break;
                    case 'tips': color = '#2db7f5'; break;
                    case 'company': color = '#722ed1'; break;
                    default: color = '#108ee9';
                }
                return <Tag color={color}>{category}</Tag>;
            },
        },
        {
            title: <span style={{}}>Vị trí</span>,
            dataIndex: "position",
            key: "position",
            width: 80,
            align: "center" as const,
            render: (position: number) => (
                <span style={{
                    backgroundColor: '#f0f0f0',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontWeight: 500
                }}>
                    {position}
                </span>
            ),
        },
        {
            title: <span style={{}}>Hình ảnh</span>,
            dataIndex: "imageUrl",
            key: "imageUrl",
            align: "center" as const,
            width: 100,
            render: (img: string) => (
                <Image
                    src={img || 'empty-img.png'}
                    alt="image"
                    width={68}
                    height={48}
                    style={{ objectFit: 'cover' }}
                />
            ),
        },
        {
            title: <span style={{}}>Trạng thái</span>,
            key: "publishedAt",
            width: 100,
            align: "center" as const,
            render: (_: unknown, record: News) => {
                const isActive = record.publishedAt && new Date(record.publishedAt) <= new Date() && new Date(record.expiresAt) >= new Date();
                return (
                    <Tag color={isActive ? 'green' : 'red'}>
                        {isActive ? 'Hoạt động' : 'Không hoạt động'}
                    </Tag>
                );
            }
        },
        {
            title: <span style={{}}>Thao tác</span>,
            key: "actions",
            width: 120,
            align: "center" as const,
            render: (_: unknown, record: News) => (
                <Space size="small">
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => router.push(`/admin/news/${record._id}`)}
                        size="small"
                        title="Chỉnh sửa"
                    />
                    <Popconfirm
                        title="Xóa tin tức"
                        description="Bạn có chắc chắn muốn xóa tin tức này?"
                        onConfirm={() => handleDeleteNewsWithLoading(record)}
                        okText="Xóa"
                        cancelText="Hủy"
                        okType="danger"
                    >
                        <Button
                            loading={loadingIds.has(record._id)} // Set loading state for this item only
                            type="link"
                            icon={<DeleteOutlined />}
                            size="small"
                            danger
                            title="Xóa"
                        />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const handleDeleteNewsWithLoading = async (record: News) => {
        setLoadingIds(prev => new Set(prev.add(record._id))); // Add the item to loading state
        try {
            await handleDeleteNews(record); // Call the delete mutation
        } finally {
            setLoadingIds(prev => {
                const newSet = new Set(prev);
                newSet.delete(record._id); // Remove the item from loading state
                return newSet;
            });
        }
    };

    return (
      <div>
        <Table
          columns={columns}
          loading={listLoading}
          dataSource={data?.data}
          rowKey="_id"
          bordered={false}
          size="middle"
          rowClassName={(_: News, idx: number) =>
            idx % 2 === 1 ? "ant-table-row-striped" : ""
          }
          style={{ borderRadius: 12 }}
          pagination={{
            pageSize: 10,
            placement: ["bottomCenter"],
          }}
        />
      </div>
    );
}
