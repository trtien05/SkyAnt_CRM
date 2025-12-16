'use client';
import dayjs from "dayjs";

import { collaboratorListApi } from "@/api/user/collaborator-api";
import { isDetailResponse } from "@/utils/response-handler";
import { useCollaboratorContext } from "../provider/collaborator-provider";
import { PAGE_SIZE } from "@/common/page-size";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEY } from "@/constants/querykey";

export function useCollaboratorList() {

    const { page, debouncedSearchName, searchAreas, searchActiveDate, searchServices, statusFilter } = useCollaboratorContext();

    const fetchData = async () => {
        try {
            
            const response = await collaboratorListApi(
                page,
                PAGE_SIZE,
                searchActiveDate ? dayjs(searchActiveDate).format('YYYY-MM-DD') : '',
                debouncedSearchName,
                searchAreas,
                searchServices,
                statusFilter
            );
            if (isDetailResponse(response)) {
                return response;
            } else {
                return { data: [], pagination: { page: 1, pageSize: 10, total: 0, totalPages: 0 } };
            }
        } catch (error) {
            console.error("Error fetching collaborators:", error);
            return { data: [], pagination: { page: 1, pageSize: 10, total: 0, totalPages: 0 } };
        }
    }

    const { isPending, data } = useQuery({
        queryKey: [
            QUERY_KEY.COLLABORATORS,
            page,
            debouncedSearchName,
            searchAreas,
            searchActiveDate,
            searchServices,
            statusFilter
        ],
        queryFn: fetchData,
        placeholderData: (prev) => prev,
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchInterval: 5000
    });

    return {
        data,
        loading: isPending,
    };
}   