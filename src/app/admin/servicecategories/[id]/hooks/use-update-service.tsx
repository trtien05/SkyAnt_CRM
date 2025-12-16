import { updateService } from "@/api/service/service-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { Service, ServiceRequest } from "@/type/services/services";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";


export const useUpdateService = (onSuccess: () => void) => {
    const queryClient = useQueryClient();
    const handleUpdateService = async (serviceId: string, data: Partial<ServiceRequest>) => {
        const response = await updateService(serviceId, data);
        if (isDetailResponse(response)) {
            return response.data;

        } else {
            throw new Error('Cập nhật dịch vụ thất bại');
        }
    }

    const mutation = useMutation({
        mutationFn: ({ serviceId, data }: { serviceId: string; data: Partial<ServiceRequest> }) => handleUpdateService(serviceId, data),
        onSuccess: (data: Service) => {
            notify({ type: 'success', message: 'Cập nhật dịch vụ thành công!' });
            onSuccess();
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.SERVICES, data.categoryId] });
        },
        onError: (error) => {
            console.error('Error updating service:', error);
            notify({ type: 'error', message: 'Cập nhật dịch vụ thất bại. Vui lòng thử lại.' });
        },
    });

    return mutation;
}