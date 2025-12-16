import { useQuery } from "@tanstack/react-query";
import { getOrderById } from "@/api/order/order-api";
import { Order } from "@/type/order/order";
import { isDetailResponse } from "@/utils/response-handler";
import { QUERY_KEY } from "@/constants/querykey";

export function useOrder(id: string, setOrder: (order: Order) => void) {
    const {
        data,
        isLoading,
        isError,
        refetch,
        isFetching,
    } = useQuery({
        queryKey: [QUERY_KEY.ORDER_DETAIL, id],
        queryFn: async () => {
            const response = await getOrderById(id);
            if (isDetailResponse(response) && response.data) {
                setOrder(response.data);
                return response.data;
            } else {
                throw new Error("Failed to fetch order data");
            }
        },
        enabled: !!id, // chỉ fetch khi id có giá trị
        staleTime: 60 * 1000, // dữ liệu tươi trong 1 phút
        refetchInterval: 60 * 1000, // tự động refetch mỗi 1 phút
        refetchOnWindowFocus: false, // không gọi lại khi user quay lại tab
    });

    return {
        order: data,
        loading: isLoading || isFetching,
        error: isError,
        refetch,
    };
}
