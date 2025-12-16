import { deleteOptionalService } from "@/api/service/optional-service-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDeleteOptionalService = (serviceId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (optionalServiceId: string) => deleteOptionalService(optionalServiceId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.OPTIONAL_SERVICES, serviceId] });
            notify({
                type: "success",
                message: "Xóa dịch vụ tùy chọn thành công!",
            });
        },
        onError: (error: Error) => {
            notify({
                type: "error",
                message: error?.message || "Đã có lỗi xảy ra khi xóa dịch vụ tùy chọn.",
            });
        },
    });
};