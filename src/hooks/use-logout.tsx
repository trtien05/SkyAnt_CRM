import { logOutApi } from "@/api/auth/auth-api";
import { notify } from "@/components/Notification";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";


export const useLogout = () => {
    const router = useRouter();
    const mutation = useMutation({
        mutationFn: () => logOutApi(),
        onSuccess: () => {
            notify({ type: 'success', message: 'Đăng xuất thành công' });
            router.push('/login');
            return;
        },
        onError: () => {
            notify({
                type: 'error',
                message: 'Thông báo',
                description: 'Đăng xuất thất bại, vui lòng thử lại.',
            });
        },
    });

    return mutation;
}