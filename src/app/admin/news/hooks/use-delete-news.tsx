import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isDetailResponse } from "@/utils/response-handler";
import { deleteNews } from "../api/news-api";
import { notify } from "@/components/Notification";
import { News } from "../type/news";
import { QUERY_KEY } from "@/constants/querykey";


export function useDeleteNews() {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async (news: News) => {
            const result = await deleteNews(news._id);
            if (!isDetailResponse(result)) {
                throw new Error("Xóa thất bại");
            }
            return result;
        },
        onSuccess: () => {
            notify({
                type: "success",
                message: "Thông báo",
                description: "Xóa news thành công!",
            });

            // ✅ Refetch lại danh sách sau khi xoá
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.NEWS] });
        },
        onError: () => {
            notify({
                type: "error",
                message: "Thông báo",
                description: "Xóa news thất bại!",
            });
        },
    });
    return mutation;
}
