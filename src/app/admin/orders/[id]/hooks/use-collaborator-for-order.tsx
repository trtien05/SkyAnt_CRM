import { useQuery } from "@tanstack/react-query";
import { getCollaboratorForOrder } from "@/api/order/order-api";
import { Collaborator } from "@/type/user/collaborator/collaborator";
import { isDetailResponse } from "@/utils/response-handler";
import { QUERY_KEY } from "@/constants/querykey";

export default function useCollaboratorForOrder(id: string) {
    const {
        data,
        isLoading,
        isError,
        refetch,
        isFetching,
    } = useQuery({
        queryKey: [QUERY_KEY.COLLABORATORFORORDER, id],
        queryFn: async () => {
            const res = await getCollaboratorForOrder(id);
            if (isDetailResponse(res) && res.data) {
                return res.data as Collaborator[];
            }
            return [];
        },
        enabled: !!id, // chỉ gọi API nếu có id
        staleTime: 1000 * 60, // cache trong 1 phút
        refetchOnWindowFocus: false, // không tự refetch khi đổi tab
    });

    return {
        collaborators: data ?? [],
        loading: isLoading || isFetching,
        error: isError,
        refetch,
    };
}
