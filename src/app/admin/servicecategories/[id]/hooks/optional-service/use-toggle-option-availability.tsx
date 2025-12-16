import { updateOptionalService } from "@/api/service/optional-service-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { OptionalService } from "@/type/services/optional";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useToggleOptionAvailability = (serviceId: string) => {
    const queryClient = useQueryClient();
    return useMutation(
        {
            mutationFn: async ({ optionalService }: { optionalService: OptionalService }) => {
                return await updateOptionalService(optionalService._id, { status: !optionalService.status });
            },
            onSuccess: (response) => {
                if (isDetailResponse(response)) {
                    // Lấy lại dữ liệu đã được invalidated và làm mới
                    queryClient.invalidateQueries({ queryKey: [QUERY_KEY.OPTIONAL_SERVICES, serviceId] });

                    // Notify thành công
                    notify({
                        type: 'success',
                        message: 'Thông báo',
                        description: 'Cập nhật trạng thái thành công!',
                    });

                } else {
                    notify({
                        type: 'error',
                        message: 'Thông báo',
                        description: 'Có lỗi xảy ra khi cập nhật trạng thái!',
                    });
                }
            },
            onError: (error) => {
                console.error('Error toggling status:', error);
                notify({
                    type: 'error',
                    message: 'Thông báo',
                    description: 'Có lỗi xảy ra khi cập nhật trạng thái!',
                });
            },
        }
    );
};
