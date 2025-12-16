import { createService } from "@/api/service/service-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { Service, ServiceRequest } from "@/type/services/services";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";



export const useCreateService = (onSuccess: () => void) => {
    const queryClient = useQueryClient();
    const handleCreateService = async (data: Partial<ServiceRequest>) => {
        const response = await createService(data);
        if (isDetailResponse(response)) {
            return response.data;
        } else {
            throw new Error('Tạo dịch vụ thất bại');
        }
    }

    const mutation = useMutation({
        mutationFn: ({ data }: { data: Partial<ServiceRequest> }) => handleCreateService(data),
        onSuccess: (data: Service) => {
            notify({ type: 'success', message: 'Tạo dịch vụ thành công!' });
            onSuccess();
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.SERVICES, data.categoryId] });
        },
        onError: (error) => {
            console.error('Error creating service:', error);
            notify({ type: 'error', message: 'Tạo dịch vụ thất bại. Vui lòng thử lại.' });
        },
    });

    return mutation;
}