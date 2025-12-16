import { useState } from "react";
import { getNews } from "../../../api/news-api";
import { isDetailResponse } from "@/utils/response-handler";
import { News } from "../../../type/news";


export const useGetPost = () => {
    const [loading, setLoading] = useState(false);
    const getPost = async (id: string): Promise<News | null> => {
        try {
            setLoading(true);
            const response = await getNews(id);
            if (!response) {
                return null;
            }
            if (isDetailResponse(response)) {
                return response.data;
            }
        } catch (error) {
            console.error("Error fetching post:", error);
            throw error;
        } finally {
            setLoading(false);
        }
        return null;
    };

    return { getPost, loading };
}