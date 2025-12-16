"use client";

import React, { useEffect } from "react";
import { Button, Checkbox, Form, Input, Spin } from "antd";
import { useLogin } from "../hooks/use-login";

type FieldType = {
  phone?: string;
  password?: string;
  remember?: boolean;
};

export default function LoginForm() {
  const [form] = Form.useForm();
  const { mutateAsync: loginMutate, isPending: loading } = useLogin();
  useEffect(() => {
    if (typeof window === "undefined") return; // <-- Fix quan trọng

    const rememberedPhone = localStorage.getItem("rememberedPhone");
    const rememberedPassword = localStorage.getItem(
      "rememberedPassword"
    );

    if (rememberedPhone && rememberedPassword) {
      form.setFieldsValue({
        phone: rememberedPhone,
        password: rememberedPassword,
        remember: true,
      });
    }
  }, [form]);

  const onFinish = async (values: FieldType) => {
    if (typeof window !== "undefined") {
      if (values.remember) {
        localStorage.setItem("rememberedPhone", values.phone!);
        localStorage.setItem("rememberedPassword", values.password!);
      } else {
        localStorage.removeItem("rememberedPhone");
        localStorage.removeItem("rememberedPassword");
      }
    }

    await loginMutate({
      phone: values.phone!,
      password: values.password!,
    });
  };

  return (
    <>
      <Spin spinning={loading} fullscreen />

      <Form
        form={form}
        name="loginForm"
        layout="vertical"
        style={{ maxWidth: 800, margin: "50px 5px" }}
        initialValues={{ remember: true }}
        autoComplete="off"
        onFinish={onFinish}
      >
        <Form.Item<FieldType>
          label="Tên đăng nhập"
          name="phone"
          rules={[
            { required: true, message: "Please input your phone!" },
          ]}
        >
          <Input placeholder="phone" />
        </Form.Item>

        <Form.Item<FieldType>
          label="Mật khẩu"
          name="password"
          rules={[
            {
              required: true,
              message: "Please input your password!",
            },
          ]}
        >
          <Input.Password placeholder="Password" />
        </Form.Item>

        <Form.Item name="remember" valuePropName="checked">
          <Checkbox style={{ color: "#fcda00" }}>
            <span style={{ color: "#333" }}>Lưu tài khoản</span>
          </Checkbox>
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            style={{
              background: "linear-gradient(135deg, #fcda00, #f6ec1b)",
              width: "100%",
            }}
          >
            Đăng nhập
          </Button>
        </Form.Item>
      </Form>
    </>
  );
}
