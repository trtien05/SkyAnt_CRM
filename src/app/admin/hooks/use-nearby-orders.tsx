import { recentOrdersApi } from "@/api/dashboard/dashboard-api";
import { QUERY_KEY } from "@/constants/querykey";
import { isDetailResponse } from "@/utils/response-handler";
import { useQuery } from "@tanstack/react-query";


const fetchRecentOrders = async () => {
    const res = await recentOrdersApi();
    if (isDetailResponse(res)) {
        return res.data;
    } else return [];

};

export const useNearByOrders = () => {
    const { isPending, data } = useQuery({
        queryKey: [QUERY_KEY.DASHBOARD, 'nearby-orders'],
        queryFn: fetchRecentOrders,
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchInterval: 10000, // 10 seconds
    });
    return {
        isLoading: isPending,
        recentOrders: data || []
    };
}