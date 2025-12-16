import { createCollaboratorApi } from "@/api/user/collaborator-api";
import { notify } from "@/components/Notification";
import { CollaboratorFormData } from "@/type/user/collaborator/collaborator";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isDetailResponse } from "@/utils/response-handler";
import { QUERY_KEY } from "@/constants/querykey";


export function useCreateCollaborator(onSuccess: () => void) {
    const queryClient = useQueryClient();

    const handleCreate = async (values: CollaboratorFormData) => {
        const result = await createCollaboratorApi(values);
        if (isDetailResponse(result)) {
            return result;
        } else {
            throw new Error('Failed to create collaborator');
        }
    };

    const mutation = useMutation({
        mutationFn: handleCreate,
        onSuccess: () => {
            notify({ type: 'success', message: 'Tạo cộng tác viên thành công!' });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.COLLABORATORS] });
            onSuccess();
        },
        onError: () => {
            notify({ type: 'error', message: 'Tạo cộng tác viên thất bại, vui lòng thử lại sau' });
        }
    })

    return {
        handleFinish: mutation.mutate,
        loading: mutation.isPending,
    }
}