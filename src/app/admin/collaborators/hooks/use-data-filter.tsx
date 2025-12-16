
import { collaboratorAreasApi, collaboratorServicesApi } from "@/api/user/collaborator-api";
import { isDetailResponse } from "@/utils/response-handler";
import { useQueries } from "@tanstack/react-query";
import { QUERY_KEY } from "@/constants/querykey";



export function useDataFilter() {

    const fetchServiceCategories = async () => {
        try {
            const servicesRes = await collaboratorServicesApi();
            if (isDetailResponse(servicesRes)) {
                return servicesRes.data;
            } else {
                throw new Error("Failed to fetch services");
            }
        } catch {
            throw new Error("Error fetching services");
        }
    }

    const fetchAreas = async () => {
        try {
            const areasRes = await collaboratorAreasApi();
            if (isDetailResponse(areasRes)) {
                return areasRes.data;
            } else {
                throw new Error("Failed to fetch areas");
            }
        } catch {
            throw new Error("Error fetching areas");
        }
    }

    const result = useQueries({
        queries: [
            {
                queryKey: [QUERY_KEY.SERVICES_SEARCH],
                queryFn: fetchServiceCategories,
                staleTime: 10 * 60 * 1000, // 10 minutes
            },
            {
                queryKey: [QUERY_KEY.AREAS_SEARCH],
                queryFn: fetchAreas,
                staleTime: 10 * 60 * 1000, // 10 minutes
            }
        ]
    })

    return {
        loading: result.some(r => r.isPending),
        dataFilter: {
            areas: result[1].data || [],
            services: result[0].data || []
        },

    }
}