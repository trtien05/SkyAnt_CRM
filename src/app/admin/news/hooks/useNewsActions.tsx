import { useMutation, useQueryClient } from "@tanstack/react-query";
import { NewsRequest } from "../type/news";
import { createNews, updateNews } from "../api/news-api";
import { notify } from "@/components/Notification";
import { isDetailResponse } from "@/utils/response-handler";
import { QUERY_KEY } from "@/constants/querykey";

export function useNewsActions() {

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async (news: NewsRequest) => {
            const { _id, ...rest } = news;
            const response = _id
                ? await updateNews(_id, rest)
                : await createNews(rest);

            if (!isDetailResponse(response)) {
                throw new Error(_id ? "Cập nhật thất bại" : "Tạo thất bại");
            }

            return response;
        },

        onSuccess: (_, news) => {
            const isEdit = !!news._id;

            notify({
                type: "success",
                message: "Thông báo",
                description: isEdit
                    ? "Cập nhật news thành công!"
                    : "Tạo news thành công!",
            });

            // ✅ Làm mới lại danh sách news
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.NEWS] });
        },

        onError: (_, news) => {
            const isEdit = !!news._id;

            notify({
                type: "error",
                message: "Thông báo",
                description: isEdit
                    ? "Cập nhật news thất bại!"
                    : "Tạo news thất bại!",
            });
        },
    });

    return mutation;
}
