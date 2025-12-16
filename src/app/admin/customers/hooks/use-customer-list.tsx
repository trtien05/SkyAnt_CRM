import { customerListApi } from "@/api/user/customer-api";
import { useCustomerContext } from "../provider/customer-provider";
import { PAGE_SIZE } from "@/common/page-size";
import { isDetailResponse } from "@/utils/response-handler";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEY } from "@/constants/querykey";


export function useCustomerList() {
    const { page, searchCustomerName, searchAddress, searchCustomerCode, searchCreatedAt } = useCustomerContext();
    const fetchCustomers = async () => {
        try {
            const res = await customerListApi(
                page,
                PAGE_SIZE,
                searchCustomerCode,
                searchCreatedAt,
                searchCustomerName,
                searchAddress,
            );
            if (isDetailResponse(res)) {
                return res;
            } else {
                return { data: [], pagination: { total: 0, page: 1, pageSize: PAGE_SIZE } };
            }
        } catch (error) {
            console.error("Error fetching customers:", error);
        }
    };

    const { isPending, data } = useQuery({
        queryKey: [
            QUERY_KEY.CUSTOMERS,
            page,
            searchCustomerName,
            searchAddress,
            searchCustomerCode,
            searchCreatedAt
        ],
        queryFn: fetchCustomers,
        placeholderData: (prev) => prev,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    return {
        loading: isPending,
        data: data,
    };
}
