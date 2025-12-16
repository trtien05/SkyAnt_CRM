import { getOptionalService } from "@/api/service/optional-service-api";
import { QUERY_KEY } from "@/constants/querykey";
import { isDetailResponse } from "@/utils/response-handler";
import { useQuery } from "@tanstack/react-query";



export const useOptionalServices = (serviceId: string) => {
    const fetchOptionalServices = async () => {
        try {
            const response = await getOptionalService(serviceId);
            if (isDetailResponse(response)) {
                return response.data;
            } else {
                return [];
            }
        } catch (error) {
            console.error('Error fetching optional services:', error);
            return [];
        }
    };

    const { data, isPending } = useQuery({
        queryKey: [QUERY_KEY.OPTIONAL_SERVICES, serviceId],
        queryFn: fetchOptionalServices,
        refetchInterval: 30000, // Refetch every 30 seconds
        placeholderData: (prev) => prev,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
    return {
        loading: isPending,
        optionalServices: data,
    };
}