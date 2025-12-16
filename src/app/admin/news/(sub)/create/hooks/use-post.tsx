import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormDatafetcher } from "@/api/fetcher-api";
import { BACKEND_URL } from "@/common/api";
import { notify } from "@/components/Notification";
import { isDetailResponse } from "@/utils/response-handler";
import { QUERY_KEY } from "@/constants/querykey";

export const useCreateNews = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await FormDatafetcher(`${BACKEND_URL}/news_manager`, {
        method: "POST",
        body: formData,
      });
      if (!isDetailResponse(response)) {
        throw new Error("Failed to create news article");
      }
      return response;
    },

    onSuccess: () => {
      notify({
        type: "success",
        message: "News article created successfully!",
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.NEWS] });
      router.push("/admin/news");
    },

    onError: () => {
      notify({
        type: "error",
        message: "Failed to create news article",
      });
    },
  });

  return {
    createNews: mutation.mutate,
    createNewsAsync: mutation.mutateAsync,
    loading: mutation.isPending,
  };
};
