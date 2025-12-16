import { getServicesByCategoryId } from "@/api/service/service-api";
import { isDetailResponse } from "@/utils/response-handler";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEY } from "@/constants/querykey";

export const useGetServiceList = (serviceCategoryId: string) => {

    const fetchServices = async () => {
        try {
            const response = await getServicesByCategoryId(serviceCategoryId);
            if (isDetailResponse(response)) {
                return response.data;
            }
        } catch (error) {
            console.error('Error fetching services:', error);
        }
    }

    const { data, isPending, refetch } = useQuery({
        queryKey: [QUERY_KEY.SERVICES, serviceCategoryId],
        queryFn: fetchServices,
        enabled: !!serviceCategoryId,
    });


    return {
        loading: isPending,
        services: data,
        refetch
    };
};