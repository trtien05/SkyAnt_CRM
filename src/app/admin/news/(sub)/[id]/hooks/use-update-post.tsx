
import { FormDatafetcher } from "@/api/fetcher-api";
import { useState } from "react";
import { NEWS_URL } from "../../../constants/api";
import { isDetailResponse } from "@/utils/response-handler";

export const useUpdatePost = () => {
    const [loading, setLoading] = useState(false);
    const updatePost = async (id: string, formData: FormData) => {
        try {
            setLoading(true);
            const response = await FormDatafetcher(`${NEWS_URL}/${id}`, {
                method: 'PATCH',
                body: formData,
            });
            if (!response) {
                return false;
            }
            if (isDetailResponse(response)) {
                return true;
            }
        } catch (error) {
            console.error("Error updating post:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    return { updatePost, loading };
}