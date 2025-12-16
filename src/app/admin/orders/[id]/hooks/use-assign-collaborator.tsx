import { useMutation, useQueryClient } from "@tanstack/react-query";
import { assignCollaboratorToOrder } from "@/api/order/order-api";
import { notify } from "@/components/Notification";
import { isDetailResponse } from "@/utils/response-handler";
import { QUERY_KEY } from "@/constants/querykey";

export function useAssignCollaborator(
    id: string,
    selectedCollaboratorId: string,
    userId: string | undefined,
    transferNote: string,
) {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async () => {
            if (!selectedCollaboratorId) {
                throw new Error("Vui lòng chọn cộng tác viên trước khi gán!");
            }

            const response = await assignCollaboratorToOrder(
                id,
                selectedCollaboratorId,
                userId || "",
                transferNote
            );

            if (!isDetailResponse(response) || !response.data) {
                throw new Error("Gán cộng tác viên thất bại!");
            }

            return response;
        },

        onSuccess: () => {
            notify({
                type: "success",
                message: "Thông báo",
                description: "Cộng tác viên đã được gán thành công!",
            });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ORDER_DETAIL, id] });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ORDERS] });
        },

        onError: (error: Error) => {
            if (error.message.includes("chọn cộng tác viên")) {
                notify({
                    type: "warning",
                    message: "Thông báo",
                    description: error.message,
                });
            } else {
                console.error("Error assigning collaborator:", error);
                notify({
                    type: "error",
                    message: "Thông báo",
                    description: "Gán cộng tác viên thất bại. Vui lòng thử lại!",
                });
            }
        },
    });

    return {
        handleAssignCollaborator: mutation.mutate,
        loading: mutation.isPending,
    };
}
