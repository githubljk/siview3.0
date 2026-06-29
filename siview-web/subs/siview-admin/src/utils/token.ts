import { toUpper, } from 'lodash-es'
import { AppKeyEnum, } from '@/enums'
export function createAccessTokenKey(appkey: AppKeyEnum) {
    return `${toUpper(appkey)}__ACCESS_TOKEN`.replaceAll('-', '_')
}