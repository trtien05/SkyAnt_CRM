import { deleteCouponApi } from "@/api/promotion/coupons-api";
import { notify } from "@/components/Notification";
import { QUERY_KEY } from "@/constants/querykey";
import { useMutation, useQueryClient } from "@tanstack/react-query"



export const useDeletePromotion = () => {
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: async (id: string) => {
            return await deleteCouponApi(id);
        },
        onSuccess: () => {
            notify({
                type: 'success',
                message: 'Thông báo',
                description: 'Xoá khuyến mãi thành công, không cho phép xoá hay chỉnh sửa khi quảng cáo đã chạy.!',
            });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.PROMOTIONS] });
        },
        onError: () => {
            notify({
                type: 'error',
                message: 'Thông báo',
                description: 'Xoá khuyến mãi thất bại, không cho phép xoá hay chỉnh sửa khi quảng cáo đã chạy.!',
            });
        },
    });

    return {
        handleDeletePromotion: (id: string) => mutation.mutate(id),
        deleting: mutation.isPending,
    };
}