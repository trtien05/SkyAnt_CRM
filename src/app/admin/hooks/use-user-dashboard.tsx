import { userDashboardApi } from "@/api/dashboard/dashboard-api";
import { QUERY_KEY } from "@/constants/querykey";
import { ViewState } from "@/type/other/viewState";
import { isDetailResponse } from "@/utils/response-handler";
import { useQuery } from "@tanstack/react-query";

const fetchData = async (viewState: ViewState) => {
    const response = await userDashboardApi(viewState);
    if (isDetailResponse(response)) {
        return response.data.map(item => ({
            date: viewState === 'weekly' ? 'Ngày ' + item.date : viewState === 'monthly' ? 'Tuần ' + item.date : 'Tháng ' + item.date,
            oldCustomerCount: item.oldCustomerCount,
            newCustomerCount: item.newCustomerCount,
        }));
    } else {
        return [];
    }
};

export const useUserDashboard = (viewState: ViewState) => {
    const { isPending, data } = useQuery({
        queryKey: [QUERY_KEY.DASHBOARD, 'user', viewState],
        queryFn: () => fetchData(viewState),
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        refetchInterval: 10000, // 10 seconds
    });
    return {
        isLoading: isPending,
        data: data || []
    };
}