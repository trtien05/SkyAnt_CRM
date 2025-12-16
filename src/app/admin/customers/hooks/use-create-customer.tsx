import { createCustomerApi } from "@/api/user/customer-api";
import { notify } from "@/components/Notification";
import { User } from "@/type/user/user";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/constants/querykey";


export function useCreateCustomer(handleResetForm: () => void) {
    const queryClient = useQueryClient();

    const postData = async (values: User) => {
        const userData = await createCustomerApi(values);
        if (userData && 'data' in userData) {
            return userData.data;
        } else {
            throw new Error('Failed to create customer');
        }
    };
    const mutation = useMutation({
        mutationFn: (newCustomer: User) => postData(newCustomer),
        onSuccess: () => {
            notify({
                type: 'success',
                message: 'Thông báo',
                description: 'Thêm khách hàng thành công!',
            });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.CUSTOMERS] });
            handleResetForm();
        },
        onError: () => {
            notify({
                type: 'error',
                message: 'Thông báo',
                description: 'Thêm khách hàng thất bại, vui lòng thử lại!',
            });
        }
    });
    return { handleFinish: mutation.mutate, loading: mutation.isPending };
}