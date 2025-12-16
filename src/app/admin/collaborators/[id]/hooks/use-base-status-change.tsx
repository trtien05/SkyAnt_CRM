import { updateCollaboratorStatusApi } from "@/api/user/collaborator-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";



export const useStatusAction = () => {
    const queryClient = useQueryClient();
    const handleBaseStatusChange = async (id: string, status: string) => {
        const response = await updateCollaboratorStatusApi(id, status);
        if (isDetailResponse(response)) {
            return response.data;
        } else {
            throw new Error('Failed to update status');
        }
    }

    const { isPending: loading, mutate: handleStatusBaseChange } = useMutation({
        mutationFn: ({ id, status }: { id: string, status: string }) => handleBaseStatusChange(id, status),
        onSuccess: (_, variables) => {
            notify({ type: 'success', message: 'Cập nhật trạng thái thành công!' });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.COLLABORATOR_DETAIL, variables.id] });
        },
        onError: () => {
            notify({ type: 'error', message: 'Cập nhật trạng thái thất bại, có lỗi xảy ra vui lòng thử lại!' });
        }
    });

    return { loading, handleStatusBaseChange };
}