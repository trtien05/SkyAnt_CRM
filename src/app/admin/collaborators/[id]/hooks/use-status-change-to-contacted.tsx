import { updateStatusChangeToContactedApi } from "@/api/user/collaborator-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useStatusChangeToContacted = () => {
    const queryClient = useQueryClient();
    const statusChangeToContacted = async (_id: string, trainingAt: string) => {
        const response = await updateStatusChangeToContactedApi(_id, 'contacted', trainingAt);
        if (isDetailResponse(response)) {
            return response.data;
        } else {
            return undefined;
        }
    }

    const mutation = useMutation({
        mutationFn: ({ _id, trainingAt }: { _id: string; trainingAt: string }) => statusChangeToContacted(_id, trainingAt),
        onSuccess: (data) => {
            notify({ type: 'success', message: 'Cập nhật trạng thái thành công!' });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.COLLABORATOR_DETAIL, data?._id] });
            return data;
        },
        onError: (error) => {
            console.error('Error updating status to contacted:', error);
            notify({ type: 'error', message: 'Cập nhật trạng thái thất bại, có lỗi xảy ra vui lòng thử lại!' });
        },
    })

    return { loading: mutation.isPending, statusChangeToContacted: mutation.mutate };
}