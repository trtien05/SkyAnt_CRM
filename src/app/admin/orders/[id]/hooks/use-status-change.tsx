import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOrderStatus } from "@/api/order/order-api";
import { notify } from "@/components/Notification";
import { isDetailResponse } from "@/utils/response-handler";
import { QUERY_KEY } from "@/constants/querykey";

export function useStatusChange(
    id: string,
    userId: string | undefined,
    selectedStatus: string,
    statusChangeSuccess: () => void,
    statusChangeError: () => void
) {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async () => {
            if (!selectedStatus) throw new Error("Status is required");
            const response = await updateOrderStatus(id, selectedStatus, userId || "");
            if (!isDetailResponse(response) || !response.data) {
                throw new Error("Failed to update order status");
            }
            return response;
        },

        onSuccess: () => {
            notify({
                type: "success",
                message: "Thông báo",
                description: "Trạng thái đơn hàng đã được cập nhật thành công!",
            });

            // ✅ Refetch lại danh sách hoặc chi tiết order sau khi đổi trạng thái
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ORDERS] });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ORDER_DETAIL, id] });
            statusChangeSuccess();
        },

        onError: (error) => {
            console.error("Error updating order status:", error);
            notify({
                type: "error",
                message: "Thông báo",
                description: "Có lỗi xảy ra khi cập nhật trạng thái đơn hàng.",
            });
            statusChangeError();
        },
    });

    return {
        handleConfirmStatusChange: mutation.mutate,
        loading: mutation.isPending,
    };
}
