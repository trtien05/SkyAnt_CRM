import { updateServiceCategory } from "@/api/service/service-categories-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { CreateServiceCategory, ServiceCategory } from "@/type/services/service-category";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";


export const useUpdateServiceCategory = (handleModalCancel: () => void) => {
    const queryClient = useQueryClient();
    const handleUpdate = async (editingRecord: ServiceCategory, updatedValues: Partial<CreateServiceCategory>) => {
        const response = await updateServiceCategory(editingRecord._id, updatedValues);

        if (!response || !isDetailResponse(response)) {
            notify({ type: 'error', message: 'Cập nhật danh mục dịch vụ thất bại!' });
            throw new Error('Cập nhật danh mục dịch vụ thất bại');
        }
    }
    const mutation = useMutation({
        mutationFn: (val: { editingRecord: ServiceCategory; updatedValues: Partial<CreateServiceCategory> }) => handleUpdate(val.editingRecord, val.updatedValues),
        onSuccess: () => {
            notify({ type: 'success', message: 'Cập nhật danh mục dịch vụ thành công!' });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.SERVICE_CATEGORIES] });
            handleModalCancel();
        },
        onError: () => {
            notify({ type: 'error', message: 'Cập nhật danh mục dịch vụ thất bại!' });
        }
    })
    return mutation;
}