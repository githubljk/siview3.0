import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import type { CreateAxiosOptions, RequestOptions } from '/#/interface/http'

/**
 * Axios 数据转换接口
 */
export abstract class AxiosTransform {
  /**
   * 请求之前处理config
   */
  beforeRequestHook?: (config: AxiosRequestConfig, options: RequestOptions) => AxiosRequestConfig

  /**
   * 请求拦截器处理
   */
  requestInterceptors?: (config: AxiosRequestConfig, options: CreateAxiosOptions) => AxiosRequestConfig

  /**
   * 请求拦截器错误处理
   */
  requestInterceptorsCatch?: (error: Error) => void

  /**
   * 响应拦截器处理
   */
  responseInterceptors?: (res: AxiosResponse, options: CreateAxiosOptions) => AxiosResponse

  /**
   * 响应拦截器错误处理
   */
  responseInterceptorsCatch?: (error: any) => void

  /**
   * 响应数据处理
   */
  transformResponseData?: (res: AxiosResponse, options: RequestOptions) => any
}