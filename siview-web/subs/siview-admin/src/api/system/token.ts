
import { http } from '@/utils/http/axios'
import type { LoginResponse } from '/#/type/system/login'
/** 获取 appToken */
export function getAppToken(data: { appKey: string }) {
    return http.request<LoginResponse>({
        url: `/token/grant/${data.appKey}`,
        method: 'POST',
    })
}