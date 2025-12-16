import { updateOptionalService } from "@/api/service/optional-service-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { UpdateOptionalService } from "@/type/services/optional";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useUpdateOptionalService = (serviceId: string) => {
    const queryClient = useQueryClient();

    return useMutation(
        {
            mutationFn: ({ _id, values }: { _id: string; values: UpdateOptionalService }) => updateOptionalService(_id, values),
            onSuccess: (response) => {
                if (isDetailResponse(response)) {
                    queryClient.invalidateQueries({ queryKey: [QUERY_KEY.OPTIONAL_SERVICES, serviceId] });
                    // Notify success
                    notify({
                        type: 'success',
                        message: 'Thông báo',
                        description: 'Cập nhật tuỳ chọn thành công!',
                    });
                } else {
                    // Nếu có lỗi
                    notify({
                        type: 'error',
                        message: 'Thông báo',
                        description: 'Có lỗi xảy ra khi cập nhật tuỳ chọn!',
                    });
                }
            },
            onError: (error) => {
                console.error('Error updating option:', error);
                notify({
                    type: 'error',
                    message: 'Thông báo',
                    description: 'Có lỗi xảy ra khi cập nhật tuỳ chọn!',
                });
            },
        }
    );
};
