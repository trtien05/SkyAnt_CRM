import { collaboratorDetailApi } from "@/api/user/collaborator-api";
import { isDetailResponse } from "@/utils/response-handler";
import { QUERY_KEY } from "@/constants/querykey";
import { useQuery } from "@tanstack/react-query";



// Custom hook for collaborator data management
export const useCollaboratorData = (collaboratorId: string) => {
    const fetchCollaborator = async () => {
        if (!collaboratorId) return;
        const response = await collaboratorDetailApi(collaboratorId);
        if (isDetailResponse(response)) {
            return response.data;
        } else {
            return undefined;
        }
    };

    const { isPending: loading, data: collaborator, refetch } = useQuery({
        queryKey: [QUERY_KEY.COLLABORATOR_DETAIL, collaboratorId],
        queryFn: fetchCollaborator,
        enabled: !!collaboratorId,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    return { collaborator, loading, refetch };
};