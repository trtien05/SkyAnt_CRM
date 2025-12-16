'use client';

import { getMe } from "@/api/auth/auth-api";
import { QUERY_KEY } from "@/constants/querykey";
import { useAuth } from "@/providers/auth-context";
import { isDetailResponse } from "@/utils/response-handler";
import { useQuery } from "@tanstack/react-query";

export const useMe = () => {

    const { user, setUser, setIsAuth } = useAuth();

    const fetchMe = async () => {
        try {
            const response = await getMe();
            if (isDetailResponse(response)) {
                setUser(response.data);
                setIsAuth(true);
                return response.data;
            } else {
                setUser(null);
                setIsAuth(false);
                return null;
            }
        } catch (error) {
            console.error("Error fetching user info:", error);
            setUser(null);
            setIsAuth(false);
            return null;
        }
    }

    const { isPending } = useQuery({
        queryKey: [QUERY_KEY.ME],
        queryFn: fetchMe,
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
    });

    return {
        user,
        isLoading: isPending,
    };
};
