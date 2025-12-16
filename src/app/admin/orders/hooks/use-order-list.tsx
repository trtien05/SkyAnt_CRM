import { useQuery } from "@tanstack/react-query";
import { useOrderContext } from "../provider/order-provider";
import { getOrders } from "@/api/order/order-api";
import { isDetailResponse } from "@/utils/response-handler";
import { QUERY_KEY } from "@/constants/querykey";

export function useOrderList() {
    const { page, debouncedOrderSearch, statusSearch, createdAtStart, createdAtEnd } = useOrderContext();

    const { isPending, data } = useQuery({
        queryKey: [
            QUERY_KEY.ORDERS,
            page,
            debouncedOrderSearch,
            statusSearch,
            createdAtStart,
            createdAtEnd,
        ],
        queryFn: async () => {
            const response = await getOrders(
                page,
                debouncedOrderSearch,
                createdAtStart,
                createdAtEnd,
                statusSearch
            );
            if (isDetailResponse(response)) {
                return response;
            }
            throw new Error("Invalid response format");
        },
        refetchInterval: 5000,
        refetchOnWindowFocus: false,
        staleTime: 30 * 1000,
        placeholderData: (previousData) => previousData,
    });

    return {
        data: data,
        loading: isPending,
    };
}
