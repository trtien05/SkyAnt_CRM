import { updateOptionalService } from "@/api/service/optional-service-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { OptionalService } from "@/type/services/optional";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useToggleOptionEnable = (serviceId: string) => {
    const queryClient = useQueryClient();

    return useMutation(
        {
            mutationFn: async ({ optionalService }: { optionalService: OptionalService }) => {
                return await updateOptionalService(optionalService._id, { enable: !optionalService.enable });
            },
            onSuccess: (response) => {
                if (isDetailResponse(response)) {
                    queryClient.invalidateQueries({ queryKey: [QUERY_KEY.OPTIONAL_SERVICES, serviceId] });
                    notify({
                        type: 'success',
                        message: 'Thông báo',
                        description: 'Cập nhật cài đặt thành công!',
                    });
                } else {
                    notify({
                        type: 'error',
                        message: 'Thông báo',
                        description: 'Có lỗi xảy ra khi cập nhật cài đặt!',
                    });
                }
            },
            onError: (error) => {
                console.error('Error toggling enable:', error);
                notify({
                    type: 'error',
                    message: 'Thông báo',
                    description: 'Có lỗi xảy ra khi cập nhật cài đặt!',
                });
            },
        }
    );
};
