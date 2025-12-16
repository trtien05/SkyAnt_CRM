"use client";

import { loginApi } from "@/api/auth/auth-api";
import { notify } from "@/components/Notification";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

const login = async (phone: string, password: string) => {
  const res = await loginApi(phone, password);
  if (isDetailResponse(res)) {
    return res;
  }
  throw new Error();
};

export const useLogin = () => {
  const router = useRouter();
  const mutation = useMutation({
    mutationFn: ({
      phone,
      password,
    }: {
      phone: string;
      password: string;
    }) => login(phone, password),
    onSuccess: () => {
      // Log response and cookies to debug server-set cookies / middleware issues
      

      notify({ type: "success", message: "Đăng nhập thành công" });

      // Slight delay to allow Set-Cookie processing if needed
      router.push("/admin");
    },
    onError: () => {
      notify({
        type: "error",
        message: "Thông báo",
        description:
          "Đăng nhập thất bại, vui lòng kiểm tra lại số điện thoại hoặc mật khẩu của bạn.",
      });
    },
  });

  return mutation;
};
