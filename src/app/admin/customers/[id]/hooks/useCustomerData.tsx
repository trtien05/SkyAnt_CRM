import { customerDetailApi } from "@/api/user/customer-api";
import { QUERY_KEY } from "@/constants/querykey";
import { useQuery } from "@tanstack/react-query";

// Custom hook for customer data management
export function useCustomerData(customerId: string) {

    const fetchCustomer = async () => {
        if (!customerId) return;

        const response = await customerDetailApi(customerId);
        if (response && response.data) {
            return response.data;
        } else {
            return undefined;
        }

    }

    const { data, isPending, refetch } = useQuery({
        queryKey: [QUERY_KEY.CUSTOMER_DETAIL, customerId],
        queryFn: fetchCustomer,
        placeholderData: (prev) => prev,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
    return { customer: data, loading: isPending, refetch };
};