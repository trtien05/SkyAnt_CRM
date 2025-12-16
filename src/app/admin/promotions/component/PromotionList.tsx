'use client';
import { Card, Table, Tag, Avatar, Space, Button } from "antd";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import { PictureOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";

dayjs.extend(isBetween);

// Define the type for a promotion

import type { ColumnsType } from 'antd/es/table';

import { Promotion } from "@/type/promotion/promotion";

import { usePromotionList } from "../hooks/usePromotionList";
import { usePromotionContext } from "../provider/promotions-provider";
import { Area } from "@/type/area/area";
import { ServiceCategory } from "@/type/services/service-category";
import Image from "next/image";
import { useDeletePromotion } from "../hooks/use-delete-promotion";
import NotificationModal from "@/components/Modal";

export default function PromotionList() {
    const [openModal, setOpenModal] = useState(false);
    const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null);

    const { setPage, handleEditPromotion } = usePromotionContext();
    const { handleDeletePromotion } = useDeletePromotion();
    const { data, loading: listLoading } = usePromotionList();


    const columns: ColumnsType<Promotion> = [
        {
            title: <span style={{}}>STT</span>,
            dataIndex: "stt",
            key: "stt",
            width: 60,
            align: "center" as const,
            render: (_: unknown, __: Promotion, idx: number) => idx + 1,
        },
        {
            title: <span style={{}}>Mã Khuyến Mãi </span>,
            dataIndex: "code",
            key: "code",
            render: (code: string, record: Promotion) => (
                <div>
                    <div style={{ fontWeight: 600 }}>{code}</div>
                    <div style={{ color: '#888', fontSize: 13 }}>{record.description}</div>
                    <div style={{ color: '#373737ff', fontSize: 12 }}>Ngày tạo: {dayjs(record.createdAt).format("DD/MM/YYYY")}</div>
                </div>
            ),
            width: 220,
        },
        {
            title: <span style={{}}>Hình Thức </span>,
            dataIndex: "promotionType",
            key: "promotionType",
            width: 90,
        },
        {
            title: <span style={{}}>ThumbNail <span style={{ fontSize: 14, marginLeft: 4 }}></span></span>,
            dataIndex: "thumbNail",
            key: "thumbNail",
            align: "center" as const,
            width: 80,
            render: (img: string | null) => img ? <Image src={img} width={90} height={90} alt="thumbNail" priority /> : <Avatar shape="square" icon={<PictureOutlined />} size={48} style={{ background: '#f5f5f5', color: '#aaa' }} />,
        },
        {
            title: <span style={{}}>Background <span style={{ fontSize: 14, marginLeft: 4 }}></span></span>,
            dataIndex: "background",
            key: "background",
            align: "center" as const,
            width: 80,
            render: (img: string | null) => img ? <Image src={img} width={160} height={90} alt="background" priority /> : <Avatar shape="square" icon={<PictureOutlined />} size={48} style={{ background: '#f5f5f5', color: '#aaa' }} />,
        },
        {
            title: <span style={{}}>Khu Vực </span>,
            dataIndex: "applicableAreas",
            key: "applicableAreas",
            width: 100,
            render: (areas: Area[]) => (
                <Space>
                    {areas.length > 0 ? areas.map(area => <Tag key={area._id} style={{ fontWeight: 500 }}>{area.code}</Tag>) : <Tag style={{ fontWeight: 500 }}>Toàn quốc</Tag>}
                </Space>
            ),
        },
        {
            title: <span style={{}}>Loại dịch vụ áp dụng </span>,
            dataIndex: "serviceApply",
            key: "serviceApply",
            width: 100,
            render: (svs: ServiceCategory[]) => (
                <Space>
                    {Array.isArray(svs) && svs.length > 0
                        ? svs.map(sv => (
                            <Tag key={sv._id} style={{ fontWeight: 500 }}>{sv.name}</Tag>
                        ))
                        : <Tag style={{ fontWeight: 500 }}>Toàn bộ dịch vụ</Tag>}
                </Space>
            ),
        },
        {
            title: <span style={{}}>Trạng Thái </span>,
            dataIndex: "status",
            key: "status",
            width: 120,
            render: (_: undefined, promotion: Promotion) => {
                const dateNow = dayjs();
                const startAt = promotion.startAt ? dayjs(promotion.startAt) : null;
                const endAt = promotion.endAt ? dayjs(promotion.endAt) : null;

                let status = 0; // 0: Không xác định, 1: Đang diễn ra, 2: Đã kết thúc, 3: Chưa bắt đầu

                if (startAt && endAt) {
                    if (dateNow.isBefore(startAt)) {
                        status = 0; // Chưa bắt đầu
                    } else if (dateNow.isBetween(startAt, endAt, null, '[]')) {
                        status = 1; // Đang diễn ra
                    } else if (dateNow.isAfter(endAt)) {
                        status = 2; // Đã kết thúc
                    }
                }

                return (
                    <div style={{ fontWeight: 500 }}>
                        {status === 1
                            ? <Tag color="#52c41a">Đang diễn ra</Tag>
                            : status === 2
                                ? <Tag color="#ff4d4f">Đã kết thúc</Tag>
                                : status === 0
                                    ? <Tag color="#1890ff">Chưa bắt đầu</Tag>
                                    : <Tag color="#fafafa">Không xác định</Tag>}
                    </div>
                )
            }
        },
        {
            title: <span>Sử Dụng</span>,
            dataIndex: "limitCount",
            align: "center" as const,
            width: 80,
            render: (_: unknown, promotion: Promotion) => {
                return (
                    <div style={{ fontWeight: 500 }}>
                        {promotion.countUse} / {promotion.limitCount ? promotion.limitCount : '∞'}
                    </div>
                )
            }
        },
        {
            title: <span style={{}}>Thời gian khuyến mãi  </span>,
            dataIndex: "startAt",
            key: "startAt",
            width: 140,
            render: (date: string, promotion: Promotion) => (
                <div style={{ fontWeight: 500 }}>
                    Từ: {dayjs(date).format("DD/MM/YYYY HH:mm")}
                    <br />
                    Đến: {promotion.endAt ? dayjs(promotion.endAt).format("DD/MM/YYYY HH:mm") : 'Không giới hạn'}
                </div>
            ),
        },
        {
            title: <span style={{}}>Thao tác</span>,
            key: "actions",
            width: 100,
            align: "center" as const,
            render: (_: unknown, record: Promotion) => (
                <div>
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => handleEditPromotion(record)}
                        size="small"
                    >
                        Sửa
                    </Button>
                    <Button
                        type="link"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => {
                            setSelectedPromotion(record);
                            setOpenModal(true);
                        }}
                        size="small"
                    >
                        Xóa
                    </Button>
                </div>
            ),
        },
    ];

    return (
      <>
        <Card style={{ borderRadius: 12, overflow: "hidden" }}>
          <Table
            rowKey="_id"
            columns={columns}
            dataSource={data?.data || []}
            bordered={false}
            size="small"
            className="small-font-table"
            loading={listLoading}
            rowClassName={(_: Promotion, idx: number) =>
              idx % 2 === 1 ? "ant-table-row-striped" : ""
            }
            style={{ borderRadius: 12 }}
            pagination={{
              pageSize: data?.pagination?.pageSize || 5,
              current: data?.pagination?.page || 1,
              total: data?.pagination?.total || 0,
              placement: ["bottomCenter"],
              onChange: (page) => {
                setPage(page);
              },
            }}
          />
        </Card>

        <NotificationModal
          open={openModal}
          setOpen={setOpenModal}
          message={`Bạn có chắc chắn muốn xóa khuyến mãi "${selectedPromotion?.code}"?`}
          onOk={() => {
            if (selectedPromotion) {
              handleDeletePromotion(selectedPromotion._id);
              setOpenModal(false);
              setSelectedPromotion(null);
            }
          }}
        />
      </>
    );
}