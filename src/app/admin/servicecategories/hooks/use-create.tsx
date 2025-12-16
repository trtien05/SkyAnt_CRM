import { createServiceCategory } from "@/api/service/service-categories-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { CreateServiceCategory } from "@/type/services/service-category";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";



export const useCreateServiceCategory = (handleModalCancel: () => void) => {
    const queryClient = useQueryClient();
    const handleCreate = async (values: CreateServiceCategory, thumbNailFile: File | null) => {
        const response = await createServiceCategory({
            ...values,
            percentPlatformFee: Number(values.percentPlatformFee) || 0,
            thumbNail: thumbNailFile,
        });

        if (!response || !isDetailResponse(response)) {
            notify({ type: 'error', message: 'Tạo danh mục dịch vụ thất bại!' });
            throw new Error('Tạo danh mục dịch vụ thất bại');
        }
    }
    const mutation = useMutation({
        mutationFn: (val: { values: CreateServiceCategory; thumbNailFile: File | null }) => handleCreate(val.values, val.thumbNailFile),
        onSuccess: () => {
            notify({ type: 'success', message: 'Tạo danh mục dịch vụ thành công!' });
            handleModalCancel();
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.SERVICE_CATEGORIES] });
        },
        onError: () => {
            notify({ type: 'error', message: 'Tạo danh mục dịch vụ thất bại!' });
        }
    })
    return mutation;
}