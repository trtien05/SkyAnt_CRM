"use client";

import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import {
  Button,
  Form,
  Input,
  Upload,
  Card,
  Space,
  message,
  Row,
  Col,
  Select,
  DatePicker,
  Modal,
  Tabs,
} from "antd";
import { useState } from "react";
import {
  PlusOutlined,
  DeleteOutlined,
  EyeOutlined,
  SaveOutlined,
  EditOutlined,
} from "@ant-design/icons";
import type { UploadFile, UploadProps } from "antd";
import dayjs from "dayjs";

import { useCreateNews } from "./hooks/use-post";
import { notify } from "@/components/Notification";

import Preview from "../components/preview";
import { useRemoveImage } from "../../hooks/use-remove-image";
import Image from "next/image";

const { TextArea } = Input;

const NewsCategory = [
  "Tin tức",
  "Khuyến mãi",
  "Dịch vụ",
  "Hướng dẫn",
  "Giới thiệu",
  "Câu hỏi thường gặp",
  "Điều khoản",
  "Chính sách bảo mật",
];

interface NewsFormData {
  title: string;
  shortDescription: string;
  content: string;
  image: UploadFile[];
  category: string;
  publishedAt: dayjs.Dayjs | null;
  expiresAt?: dayjs.Dayjs | null;
}

export default function PostPage() {
  const [form] = Form.useForm<NewsFormData>();
  const [content, setContent] = useState<string>("");
  const [image, setImage] = useState<UploadFile[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewMode, setPreviewMode] = useState(false);

  const [imageContents, setImageContents] = useState<string[]>([]);

  const { loading, createNewsAsync } = useCreateNews();
  const { mutate: removeImage } = useRemoveImage();

  // Handle image upload
  const handleImageChange: UploadProps["onChange"] = ({
    fileList,
  }) => {
    setImage(fileList);
  };

  // Handle image preview
  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as File);
    }
    setPreviewImage(file.url || file.preview || "");
    setPreviewOpen(true);
  };

  // Convert file to base64 for preview
  const getBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const onSubmit = async (values: NewsFormData) => {
    try {
      // Prepare form data for backend
      const formData = new FormData();
      // Add text fields
      formData.append("title", values.title);
      formData.append(
        "shortDescription",
        values.shortDescription || ""
      );
      formData.append("content", content);
      formData.append("category", values.category);
      if (values.publishedAt) {
        formData.append("publishedAt", values.publishedAt.toString());
      }
      if (values.expiresAt) {
        formData.append("expiresAt", values.expiresAt.toString());
      }
      formData.append("imageContents", JSON.stringify(imageContents));
      // Add image if exists
      if (image.length > 0 && image[0].originFileObj) {
        formData.append("image", image[0].originFileObj);
      }
      await createNewsAsync(formData);
    } catch (error) {
      console.error("Error creating news:", error);
      message.error("Failed to create news article");
    }
  };

  const handleReset = async () => {
    if (imageContents.length > 0) {
      await removeImage(imageContents);
    }
    form.resetFields();
    setContent("");
    setImage([]);
    setImageContents([]);
    notify({ type: "info", message: "Form has been reset" });
  };

  // Custom validator for content
  const validateContent = () => {
    if (!content || content.trim() === "" || content === "<p></p>") {
      return Promise.reject(new Error("Please enter content"));
    }
    return Promise.resolve();
  };

  // Upload button
  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload Image</div>
    </div>
  );

  return (
    <div
      style={{
        padding: "24px",
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      <Card
        title={
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>📝 Tạo tin tức mới</span>
            <Button
              icon={<EyeOutlined />}
              onClick={() => setPreviewMode(!previewMode)}
              type={previewMode ? "primary" : "default"}
            >
              {previewMode ? "Edit Mode" : "Preview Mode"}
            </Button>
          </div>
        }
        style={{ marginBottom: "24px" }}
      >
        <Tabs
          activeKey={previewMode ? "preview" : "edit"}
          onChange={(key) => setPreviewMode(key === "preview")}
          items={[
            {
              key: "edit",
              label: (
                <span>
                  <EditOutlined /> Edit
                </span>
              ),
              children: (
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={onSubmit}
                  autoComplete="off"
                  size="large"
                >
                  <Row gutter={[24, 0]}>
                    {/* Left Column */}
                    <Col xs={24} lg={16}>
                      {/* Content Editor */}
                      <Form.Item
                        label="Content"
                        name="content"
                        rules={[{ validator: validateContent }]}
                      >
                        <div
                          style={{
                            border: "1px solid #d9d9d9",
                            borderRadius: "6px",
                          }}
                        >
                          <SimpleEditor
                            init={content}
                            setContent={setContent}
                            setImageContents={setImageContents}
                          />
                        </div>
                      </Form.Item>
                    </Col>

                    {/* Right Column */}
                    <Col xs={24} lg={8}>
                      <Form.Item
                        label="Category"
                        name="category"
                        rules={[
                          {
                            required: true,
                            message: "Please enter category",
                          },
                        ]}
                      >
                        <Select placeholder="Select category...">
                          {NewsCategory.map((cat) => (
                            <Select.Option key={cat} value={cat}>
                              {cat}
                            </Select.Option>
                          ))}
                        </Select>
                      </Form.Item>
                      {/* Title */}
                      <Form.Item
                        name="title"
                        label="Title"
                        rules={[
                          {
                            required: true,
                            message: "Please enter title",
                          },
                          {
                            min: 5,
                            message:
                              "Title must be at least 5 characters",
                          },
                          {
                            max: 200,
                            message:
                              "Title cannot exceed 200 characters",
                          },
                        ]}
                      >
                        <Input
                          placeholder="Enter news title..."
                          showCount
                          maxLength={200}
                        />
                      </Form.Item>
                      {/* Short Description */}
                      <Form.Item
                        name="shortDescription"
                        label="Short Description"
                      >
                        <TextArea
                          placeholder="Enter a brief description..."
                          showCount
                          maxLength={500}
                          rows={4}
                          style={{ resize: "vertical" }}
                        />
                      </Form.Item>
                      <Form.Item
                        name="publishedAt"
                        label="Published At"
                        rules={[
                          {
                            required: true,
                            message: "Please select publish date",
                          },
                        ]}
                      >
                        <DatePicker
                          style={{ width: "100%" }}
                          placeholder="Select publish date"
                          showTime
                        />
                      </Form.Item>
                      <Form.Item
                        name="expiresAt"
                        label="Expires At"
                        rules={[
                          {
                            required: true,
                            message: "Please select expiration date",
                          },
                        ]}
                      >
                        <DatePicker
                          style={{ width: "100%" }}
                          placeholder="Select expiration date"
                          showTime
                          disabledDate={(current) =>
                            current && current < dayjs().endOf("day")
                          }
                        />
                      </Form.Item>
                      {/* Featured Image */}
                      <Form.Item name="image" label="Featured Image">
                        <div>
                          <Upload
                            listType="picture-card"
                            fileList={image}
                            onChange={handleImageChange}
                            onPreview={handlePreview}
                            beforeUpload={() => false} // Prevent auto upload
                            accept="image/*"
                            maxCount={1}
                          >
                            {image.length >= 1 ? null : uploadButton}
                          </Upload>
                          <div
                            style={{
                              fontSize: "12px",
                              color: "#666",
                              marginTop: "8px",
                            }}
                          >
                            Recommended size: 1200x630px (16:9 ratio)
                            <br />
                            Max file size: 10MB
                            <br />
                            Supported formats: JPG, PNG, WebP
                          </div>
                        </div>
                      </Form.Item>
                      <Form.Item>
                        <Space
                          orientation="vertical"
                          style={{ width: "100%" }}
                        >
                          <Button
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                            size="large"
                            block
                            icon={<SaveOutlined />}
                          >
                            {loading
                              ? "Creating..."
                              : "Create Article"}
                          </Button>

                          <Button
                            type="default"
                            onClick={handleReset}
                            size="large"
                            block
                            icon={<DeleteOutlined />}
                            loading={loading}
                          >
                            Clear All
                          </Button>
                        </Space>
                      </Form.Item>

                      {/* Content Preview Info */}
                      <Card
                        size="small"
                        title="Content Info"
                        style={{ marginTop: "16px" }}
                      >
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#666",
                          }}
                        >
                          <div>
                            Characters:{" "}
                            {content.replace(/<[^>]*>/g, "").length}
                          </div>
                          <div>
                            Words:{" "}
                            {
                              content
                                .replace(/<[^>]*>/g, "")
                                .split(/\s+/)
                                .filter((word) => word.length > 0)
                                .length
                            }
                          </div>
                          <div>
                            Reading time: ~
                            {Math.ceil(
                              content
                                .replace(/<[^>]*>/g, "")
                                .split(/\s+/).length / 200
                            )}{" "}
                            min
                          </div>
                          <div
                            style={{
                              marginTop: "8px",
                              paddingTop: "8px",
                              borderTop: "1px solid #f0f0f0",
                            }}
                          >
                            🖼️ Featured image:{" "}
                            {image.length > 0 ? "✅" : "❌"}
                          </div>
                          <div>
                            📝 Editor images: {imageContents.length}
                          </div>
                        </div>
                      </Card>

                      {/* Quick Preview Card */}
                      <Card
                        size="small"
                        title="Quick Preview"
                        style={{ marginTop: "16px" }}
                      >
                        <div style={{ fontSize: "11px" }}>
                          <div
                            style={{
                              fontWeight: "bold",
                              marginBottom: "4px",
                            }}
                          >
                            {form.getFieldValue("title") ||
                              "No title yet..."}
                          </div>
                          <div
                            style={{
                              color: "#666",
                              marginBottom: "6px",
                            }}
                          >
                            {form.getFieldValue("shortDescription") ||
                              "No description yet..."}
                          </div>
                          <div
                            style={{
                              maxHeight: "60px",
                              overflow: "hidden",
                              color: "#999",
                              fontSize: "10px",
                            }}
                          >
                            {content
                              .replace(/<[^>]*>/g, "")
                              .substring(0, 100) ||
                              "No content yet..."}
                            {content.replace(/<[^>]*>/g, "").length >
                              100 && "..."}
                          </div>
                        </div>
                      </Card>
                    </Col>
                  </Row>
                </Form>
              ),
            },
            {
              key: "preview",
              label: (
                <span>
                  <EyeOutlined /> Preview
                </span>
              ),
              children: (
                <div style={{ padding: "20px" }}>
                  <Card>
                    <div style={{ marginBottom: "20px" }}>
                      {/* Featured Image Preview */}
                      {image.length > 0 && image[0].url && (
                        <div
                          style={{
                            marginBottom: "20px",
                            textAlign: "center",
                          }}
                        >
                          <Image
                            src={image[0].url}
                            alt="Featured Image"
                            width={400}
                            height={400}
                            style={{
                              maxWidth: "100%",
                              maxHeight: "400px",
                              borderRadius: "8px",
                              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              setPreviewImage(
                                image[0].url || image[0].preview || ""
                              );
                              setPreviewOpen(true);
                            }}
                          />
                          <div
                            style={{
                              fontSize: "12px",
                              color: "#999",
                              marginTop: "8px",
                            }}
                          >
                            Click image to view full size
                          </div>
                        </div>
                      )}

                      {/* Title Preview */}
                      <h1
                        style={{
                          fontSize: "32px",
                          marginBottom: "10px",
                          lineHeight: "1.2",
                        }}
                      >
                        {form.getFieldValue("title") ||
                          "Article Title"}
                      </h1>

                      {/* Meta Info */}
                      <div
                        style={{
                          color: "#666",
                          marginBottom: "20px",
                          fontSize: "14px",
                          borderBottom: "1px solid #f0f0f0",
                          paddingBottom: "15px",
                        }}
                      >
                        <span>
                          📂{" "}
                          {form.getFieldValue("category") ||
                            "Category"}
                        </span>
                        {form.getFieldValue("publishedAt") && (
                          <span style={{ marginLeft: "20px" }}>
                            📅{" "}
                            {form
                              .getFieldValue("publishedAt")
                              .format("MMMM DD, YYYY")}
                          </span>
                        )}
                        <span style={{ marginLeft: "20px" }}>
                          📖 ~
                          {Math.ceil(
                            content
                              .replace(/<[^>]*>/g, "")
                              .split(/\s+/).length / 200
                          )}{" "}
                          min read
                        </span>
                      </div>

                      {/* Short Description Preview */}
                      <div
                        style={{
                          fontSize: "18px",
                          fontStyle: "italic",
                          color: "#666",
                          marginBottom: "30px",
                          padding: "15px",
                          background: "#f9f9f9",
                          borderRadius: "8px",
                          borderLeft: "4px solid #1890ff",
                        }}
                      >
                        {form.getFieldValue("shortDescription") ||
                          "Short description will appear here..."}
                      </div>

                      {/* Content Preview */}
                      <Preview content={content} />
                    </div>
                  </Card>
                </div>
              ),
            },
          ]}
        />

        {/* Image Preview Modal */}
        <Modal
          open={previewOpen}
          title="Image Preview"
          footer={null}
          onCancel={() => setPreviewOpen(false)}
          width={800}
          centered
        >
          <Image
            width={100}
            height={100}
            alt="preview"
            style={{ width: "100%", borderRadius: "8px" }}
            src={previewImage}
          />
        </Modal>
      </Card>
    </div>
  );
}
