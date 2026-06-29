import { AxiosRequestConfig } from 'axios'
// import { ResultEnum, ContentTypeEnum } from '@/enums';
import { AxiosTransform } from '@/class/AxiosTransform'

export interface CreateAxiosOptions extends AxiosRequestConfig {
  prefixUrl?: string
  transform?: AxiosTransform
  requestOptions?: RequestOptions
  authenticationScheme?: string
  // 请求次数统计
  count?: number
}

// 上传文件
export interface UploadFileParams {
  // 其他参数
  data?: Recordable
  // 文件参数接口字段名
  name?: string
  // 文件
  file: File
  // 文件名称
  filename?: string
  [key: string]: any
}

export interface RequestOptions {
  // 请求参数拼接到url
  joinParamsToUrl?: boolean
  // 格式化请求参数时间
  formatDate?: boolean
  // 是否加入url
  joinPrefix?: boolean
  // 接口地址， 不填则使用默认apiUrl
  apiUrl?: string
  // 请求拼接路径
  urlPrefix?: string
  // 错误消息提示类型
  errorMessageMode?: 'none' | 'modal'
  // 是否添加时间戳
  joinTime?: boolean
  //忽略重复请求
  ignoreCancelToken?: boolean
  // 是否携带token
  withToken?: boolean
  // 不进行任何处理，直接返回
  transformResponse?: boolean
  // 是否返回原生响应头
  returnNativeResponse?: boolean
  // 是否解析成JSON
  parseToJson?: boolean
  // 是否显示成功信息
  showSuccessMessage?: boolean
  // 是否显示失败信息
  showErrorMessage?: boolean
  // 成功的文本信息
  defaultSuccessMessage?: string
  // 错误的文本信息
  defaultErrorMessage?: string
}
