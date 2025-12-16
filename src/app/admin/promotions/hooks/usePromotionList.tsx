
// hooks/usePromotions.tsx
import { couponListApi } from '@/api/promotion/coupons-api';
import { isDetailResponse } from '@/utils/response-handler';
import { usePromotionContext } from '../provider/promotions-provider';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEY } from '@/constants/querykey';

export function usePromotionList() {
    const context = usePromotionContext();
    const {
        page,
        search,
        status,
        type,
        dateRange,
    } = context;


    const fetchData = async () => {
        const response = await couponListApi(
            page,
            6,
            search,
            status || "",
            type || "",
            dateRange ? dateRange[0] as string : "",
            dateRange ? dateRange[1] as string : ""
        );
        if (isDetailResponse(response)) {
            return response;
        }
    };
    const { data, isPending, refetch } = useQuery({
        queryKey: [QUERY_KEY.PROMOTIONS, page, search, status, type, dateRange],
        queryFn: fetchData,
        placeholderData: (prev) => prev,
    });


    return {
        data,
        loading: isPending,
        refetch,
    };
}