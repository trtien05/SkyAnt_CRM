import { revenueDashboardApi } from "@/api/dashboard/dashboard-api";
import { QUERY_KEY } from "@/constants/querykey";
import { ViewState } from "@/type/other/viewState";
import { useQuery } from "@tanstack/react-query";




const revenueApi = async (viewState: ViewState) => {
    try {
        const res = await revenueDashboardApi(viewState);
        const dataArray = 'data' in res && Array.isArray(res.data) ? res.data : [];
        let DescriptionDate = '';
        let formattedDate = 4;
        switch (viewState) {
            case 'weekly':
                DescriptionDate = 'Ngày ';
                formattedDate = 2;
                break;
            case 'monthly':
                formattedDate = 2;
                DescriptionDate = 'Tháng ';
                break;
            case 'annual':
                DescriptionDate = 'Năm ';
                break;
        }
        return dataArray.map(item => ({
            ...item,
            GMV: typeof item.GMV === 'number'
                ? Number(item.GMV)
                : parseFloat(item.GMV),
            dateDisplay: DescriptionDate + item.date.slice(-formattedDate),
        }))
    } catch (error) {
        console.error('Failed to fetch revenue data:', error);
    }
};


export const useRevenue = (viewState: ViewState) => {

    const { isPending, data } = useQuery({
        queryKey: [QUERY_KEY.DASHBOARD, 'revenue', viewState],
        queryFn: () => revenueApi(viewState),
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        refetchInterval: 10000, // 10 seconds
    });
    return {
        isLoading: isPending,
        data: data || []
    };
}