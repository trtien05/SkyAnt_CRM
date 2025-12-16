import { BACKEND_URL } from "@/common/api"
import { fetcher, FormDatafetcher } from "../fetcher-api"
import { DetailResponse } from "@/type/detailResponse/detailResponse"
import { Promotion, UpdatePromotion } from "@/type/promotion/promotion"
// API for managing coupons in the promotion system
export const couponListApi = (page: number = 1, pageSize: number = 10, code: string, status: string, promotionType: string, startDate: string, endDate: string) => {
    return fetcher<DetailResponse<Promotion[]>>(`${BACKEND_URL}/promotion_manager?page=${page}&pageSize=${pageSize}&code=${code}&status=${status}&promotionType=${promotionType}&startDate=${startDate}&endDate=${endDate}`)
}

export const addCouponApi = (data: UpdatePromotion): Promise<DetailResponse<Promotion>> => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            if (key === 'thumbNail') {
                if (value instanceof File) {
                    formData.append('thumbNailImage', value);
                }
            } else if (key === 'background') {
                if (value instanceof File) {
                    formData.append('backgroundImage', value);
                }
            } else {
                formData.append(key, value as string | File);
            }
        }
    });
    return FormDatafetcher(`${BACKEND_URL}/promotion_manager`, {
        method: 'POST',
        body: formData,
    })
}

export const updateCouponApi = (id: string, data: UpdatePromotion): Promise<DetailResponse<Promotion>> => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            if (key === 'thumbNail') {
                if (value instanceof File) {
                    formData.append('thumbNailImage', value);
                }
            } else if (key === 'background') {
                if (value instanceof File) {
                    formData.append('backgroundImage', value);
                }
            } else {
                formData.append(key, value as string);
            }
        }
    });
    return FormDatafetcher(`${BACKEND_URL}/promotion_manager/${id}`, {
        method: 'PATCH',
        body: formData,
    })
}

export const deleteCouponApi = async (id: string) => {
    return fetcher<DetailResponse<{ message: string }>>(`${BACKEND_URL}/promotion_manager/${id}`, {
        method: 'DELETE',
    })
}