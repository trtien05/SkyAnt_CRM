import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { isDetailResponse } from "@/utils/response-handler";
import { getAllNews } from "../api/news-api";
import { useNewsContext } from "../provider/news-provider";
import { QUERY_KEY } from "@/constants/querykey";


async function fetchNews(page: number, search: string, category: string | undefined, status: boolean | undefined) {
    const response = await getAllNews(page, 10, search, category, status);
    if (isDetailResponse(response)) {
        return response;
    }
    return {
        data: [],
        pagination: { page: 1, pageSize: 10, total: 0, totalPages: 0 },
    };
}

export function useNewsList() {
    const { page, search, category, status } = useNewsContext();

    const queryKey = [QUERY_KEY.NEWS, { page, search, category, status }];

    const {
        data,
        isLoading,
        isError,

    } = useQuery({
        queryKey,
        queryFn: () => fetchNews(page, search, category, status),
        placeholderData: keepPreviousData,
        staleTime: 1000 * 30,
        refetchOnWindowFocus: false,
        refetchInterval: 10000,
    });

    return {
        data,
        loading: isLoading,
        error: isError,
    };
}
