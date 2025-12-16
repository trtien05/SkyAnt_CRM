import { useMutation } from "@tanstack/react-query";
import { deleteImages } from "../api/news-api";
import { isDetailResponse } from "@/utils/response-handler";
import { notify } from "@/components/Notification";

export function useRemoveImage() {
    const mutation = useMutation({
        mutationFn: async (imageUrls: string[]) => {
            const result = await deleteImages(imageUrls);
            if (!isDetailResponse(result)) {
                notify({
                    type: "error",
                    message: "Thông báo",
                    description: "Xóa ảnh thất bại!",
                });
            }
            return result;
        },
        onSuccess: () => {
            notify({
                type: "success",
                message: "Thông báo",
                description: "Xóa ảnh thành công!",
            });
        },
        onError: () => {
            notify({
                type: "error",
                message: "Thông báo",
                description: "Xóa ảnh thất bại!",
            });
        },
    });

    return mutation;
}
