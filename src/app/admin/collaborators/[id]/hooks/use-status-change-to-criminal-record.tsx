import { updateCriminalRecordApi } from "@/api/user/collaborator-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { isDetailResponse } from "@/utils/response-handler";
import { useMutation, useQueryClient } from "@tanstack/react-query";


export const useStatusChangeToCriminalRecord = () => {
    const queryClient = useQueryClient();
    const handleUpdateCriminalRecord = async (id: string, file: File) => {
        const response = await updateCriminalRecordApi(id, file);
        if (isDetailResponse(response)) {
            return response.data;
        } else {
            throw new Error('Failed to update criminal record');
        }
    }
    const mutation = useMutation({
        mutationFn: ({ _id, file }: { _id: string, file: File }) => handleUpdateCriminalRecord(_id, file),
        onSuccess: () => {
            notify({ type: 'success', message: 'Cập nhật lý lịch tư pháp thành công!' });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.COLLABORATOR_DETAIL] });
        },
        onError: () => {
            notify({ type: 'error', message: 'Cập nhật lý lịch tư pháp thất bại, có lỗi xảy ra vui lòng thử lại!' });
        },
    })

    return mutation;
}