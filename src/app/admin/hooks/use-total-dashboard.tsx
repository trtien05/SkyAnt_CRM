import { totalCollaboratorApi, totalOrdersApi, totalRevenueApi, totalUserApi } from "@/api/dashboard/dashboard-api";
import { QUERY_KEY } from "@/constants/querykey";
import { isDetailResponse } from "@/utils/response-handler";
import { useQuery } from "@tanstack/react-query";



const fetchDashboardStats = async () => {
    try {
        const [userRes, collabRes, orderRes, revenueRes] =
            await Promise.all([
                totalUserApi(),
                totalCollaboratorApi(),
                totalOrdersApi(),
                totalRevenueApi(),
            ]);
        let totalUser = 0;
        let totalCollaborator = 0;
        let totalOrder = 0;
        let totalRevenue = 0;
        if (isDetailResponse(userRes)) {
            totalUser = userRes.data.totalCustomer;
        }
        if (isDetailResponse(collabRes)) {
            totalCollaborator = collabRes.data.totalCollaborator;
        }
        if (isDetailResponse(orderRes)) {
            totalOrder = orderRes.data.totalOrder;
        }
        if (isDetailResponse(revenueRes)) {
            totalRevenue = revenueRes.data.totalRevenue;
        }
        return {
            totalUser,
            totalCollaborator,
            totalOrder,
            totalRevenue,
        };
    } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
    }
};


export const useTotalDashboard = () => {
    const { isPending, data } = useQuery({
        queryKey: [QUERY_KEY.DASHBOARD, 'total-stats'],
        queryFn: fetchDashboardStats,
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        refetchInterval: 10000, // 10 seconds
    });
    return {
        isLoading: isPending,
        data: data || { totalUser: 0, totalCollaborator: 0, totalOrder: 0, totalRevenue: 0 }
    };
};