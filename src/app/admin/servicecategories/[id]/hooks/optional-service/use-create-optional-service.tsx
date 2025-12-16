
import { notify } from '@/components/Notification';
import { OptionalService, UpdateOptionalService } from '@/type/services/optional';
import { isDetailResponse } from '@/utils/response-handler';
import { DetailResponse } from '@/type/detailResponse/detailResponse';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createOptionalService } from '@/api/service/optional-service-api';
import { QUERY_KEY } from '@/constants/querykey';

export const useCreateOptionalService = (serviceId: string) => {
    const queryClient = useQueryClient();

    return useMutation(
        {
            mutationFn: (values: UpdateOptionalService) => createOptionalService({ ...values, serviceId }),
            onSuccess: (response: DetailResponse<OptionalService> | null) => {
                if (isDetailResponse(response)) {
                    queryClient.invalidateQueries({ queryKey: [QUERY_KEY.OPTIONAL_SERVICES, serviceId] });
                    notify({
                        type: 'success',
                        message: 'Thông báo',
                        description: 'Thêm tùy chọn thành công!',
                    });
                } else {
                    notify({
                        type: 'error',
                        message: 'Thông báo',
                        description: 'Có lỗi xảy ra khi thêm tuỳ chọn!',
                    });
                }
            },
            onError: (error: Error) => {
                console.error('Error creating option:', error);
                notify({
                    type: 'error',
                    message: 'Thông báo',
                    description: 'Có lỗi xảy ra khi thêm tuỳ chọn!',
                });
            },
        }
    );
};
