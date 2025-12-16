import { getServiceCategory } from "@/api/service/service-categories-api";
import { notify } from "@/components/Notification";
import { isDetailResponse } from "@/utils/response-handler";
import { useServiceCategoryContext } from "../providers/service-category-provider";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEY } from "@/constants/querykey";


export const useServiceCategories = () => {
    const { page, activeType } = useServiceCategoryContext();
    const fetchServiceCategories = async () => {
        try {
            const response = await getServiceCategory(page, 10, activeType);
            if (isDetailResponse(response)) {
                return response;
            }
        } catch (error) {
            console.error("Error fetching service categories:", error);
            notify({
                type: 'error',
                message: 'Lỗi khi tải danh sách danh mục dịch vụ!',
            });
        }
    }
    const { data, isPending } = useQuery({
        queryKey: [QUERY_KEY.SERVICE_CATEGORIES, page, activeType],
        queryFn: fetchServiceCategories,
        placeholderData: (prev) => prev,
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchInterval: 30000, // 30 seconds
    });
    return { serviceCategories: data, listLoading: isPending };
}