import type { CreateAxiosOptions } from '/#/interface/http'
import { VAxios } from '@/class/VAxios'
import { deepMerge } from '@/utils/common'
import { ContentTypeEnum } from '@/enums'
import { useBasicSetting, useGlobSetting } from '@/hooks'
import transform from './transform'

const { httpSetting } = useBasicSetting()
const { urlPrefix, apiUrl } = useGlobSetting()

const defaultAxiosOptions: CreateAxiosOptions = {
  timeout: httpSetting.timeout,
  authenticationScheme: 'Bearer', // 首字母大小写容易产生报错，要注意
  // 接口前缀
  prefixUrl: urlPrefix,
  headers: { 'Content-Type': ContentTypeEnum.JSON },
  // 数据处理方式
  transform,
  // 配置项，下面的选项都可以在独立的接口请求中覆盖
  requestOptions: {
    // 默认将prefix 添加到url
    joinPrefix: true,
    // 是否返回原生响应头 比如：需要获取响应头时使用该属性
    returnNativeResponse: false,
    // 需要对返回数据进行处理
    transformResponse: true,
    // post请求的时候添加参数到url
    joinParamsToUrl: false,
    // 格式化提交参数时间
    formatDate: true,
    // 消息提示类型
    errorMessageMode: 'none',
    // 接口地址
    apiUrl,
    // 接口拼接地址
    urlPrefix: urlPrefix,
    //  是否加入时间戳
    joinTime: true,
    // 忽略重复请求
    ignoreCancelToken: true,
    // 是否携带token
    withToken: true,
  },
  // 是否携带cookie
  withCredentials: true,
}

function createAxios(opt?: Partial<CreateAxiosOptions>) {
  return new VAxios(deepMerge(defaultAxiosOptions, opt || {}) as CreateAxiosOptions)
}

export const http = createAxios()
