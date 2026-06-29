import type { AxiosRequestConfig, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import type { CreateAxiosOptions, UploadFileParams, RequestOptions } from '/#/interface/http'
import { AxiosCanceler } from './VAxiosCancel'
import axios from 'axios'
import { cloneDeep, merge, isFunction } from 'lodash-es'
import { ContentTypeEnum, ResultEnum, ResponseTypeEnum, ErrorMessageEnum } from '@/enums'

/**
 * @description:  axios模块
 */
export class VAxios {
  private axiosInstance: AxiosInstance
  private options: CreateAxiosOptions

  constructor(options: CreateAxiosOptions) {
    this.options = options
    this.axiosInstance = axios.create(options)
    this.setupInterceptors()
  }

  getAxios(): AxiosInstance {
    return this.axiosInstance
  }

  /**
   * @description: 重新配置axios
   */
  configAxios(config: CreateAxiosOptions) {
    if (!this.axiosInstance) {
      return
    }
    this.createAxios(config)
  }

  /**
   * @description: 设置通用header
   */
  setHeader(headers: any): void {
    if (!this.axiosInstance) {
      return
    }
    Object.assign(this.axiosInstance.defaults.headers, headers)
  }

  /**
   * @description:   请求方法
   */
  async request<T = void, R = BasicResponseModel<T>>(
    config: AxiosRequestConfig,
    options?: RequestOptions
  ): Promise<R> {
    const { conf, opt } = this.updateConfig(config, options)
    const res = await this.axiosInstance.request(conf)
    // 判断请求是否被取消
    const isCancel = axios.isCancel(res)
    if (isCancel) {
      console.warn(`请求被取消, url: ${config.url}`)
      return {
        success: false,
      } as any
    }
    // 封装响应体
    const { transformResponseData } = this.getTransform() || {}
    const response = transformResponseData?.(res, opt)
    return response || res.data
  }

  /**
   * @description:  创建axios实例
   */
  private createAxios(config: CreateAxiosOptions): void {
    this.axiosInstance = axios.create(config)
  }

  private getTransform() {
    const { transform } = this.options
    return transform
  }

  /**
   * @description:  文件上传
   */
  uploadFile(config: AxiosRequestConfig, params: UploadFileParams) {
    const { conf } = this.updateConfig(config)
    const { file, data } = params
    const formData = new FormData()
    const fileName = params.name || 'file'
    formData.append(fileName, file)
    if (data)
      formData.append('data', new Blob([JSON.stringify(data)], { type: 'application/json' }))
    return new Promise((resolve, reject) => {
      this.axiosInstance
        .request<BasicResponseModel>(
          merge({}, conf, {
            headers: {
              'Content-type': ContentTypeEnum.FORM_DATA,
            },
            data: formData,
          })
        )
        .then(res => {
          if (!res?.data) {
            reject(ErrorMessageEnum.SERVER_ERROR)
            return
          }
          const { data } = res
          if (data.code === ResultEnum.SUCCESS) {
            resolve(data)
          } else {
            reject(data)
          }
        })
    })
  }

  /**
   * @description:  文件下载
   * @param config
   */
  downloadFile(config: AxiosRequestConfig, customFilename?: string) {
    const { conf } = this.updateConfig(config)

    return new Promise((resolve, reject) => {
      this.axiosInstance
        .request<Blob>({
          responseType: ResponseTypeEnum.BLOB,
          ...conf,
        })
        .then((res: AxiosResponse<Blob>) => {
          const { data, headers } = res
          const blob = new Blob([data])

          if (ContentTypeEnum.OCTET_STREAM !== headers['content-type']) {
            //创建一个FileReader实例
            const reader = new FileReader()
            //读取文件,结果用字符串形式表示
            reader.readAsText(blob, 'utf-8')
            //读取完成后,**获取reader.result**
            reader.onload = function () {
              console.log('result', reader.result)
            }
            return
          }
          const fileName = customFilename || headers['content-disposition'].split('=')[1]
          const downloadElement = document.createElement('a')
          //创建下载的链接
          const href = window.URL.createObjectURL(blob)
          downloadElement.href = href
          //下载后文件名
          downloadElement.download = fileName
          document.body.appendChild(downloadElement)
          //点击下载
          downloadElement.click()
          //下载完成移除元素
          document.body.removeChild(downloadElement)
          window.URL.revokeObjectURL(href)

          resolve('下载成功')
        })
        .catch((err: Error) => {
          reject(err)
        })
    })
  }

  private updateConfig(
    config: AxiosRequestConfig | CreateAxiosOptions,
    options?: RequestOptions
  ): { conf: CreateAxiosOptions; opt: RequestOptions } {
    let count = (config as CreateAxiosOptions).count
    if (count) {
      count++
      return {
        conf: {
          ...config,
          count,
        },
        opt: (config as CreateAxiosOptions).requestOptions as RequestOptions,
      }
    }

    let conf: CreateAxiosOptions = cloneDeep(config)
    const transform = this.getTransform()
    const { requestOptions } = this.options
    const opt: RequestOptions = Object.assign({}, requestOptions, options)
    const { beforeRequestHook } = transform || {}

    if (isFunction(beforeRequestHook)) conf = beforeRequestHook(conf, opt)
    //这里重新 赋值成最新的配置
    conf.requestOptions = opt
    conf.count = 1
    return {
      conf,
      opt,
    }
  }

  /**
   * @description: 拦截器配置
   */
  private setupInterceptors() {
    const transform = this.getTransform()

    if (!transform) return

    const {
      requestInterceptors,
      requestInterceptorsCatch,
      responseInterceptors,
      responseInterceptorsCatch,
    } = transform

    const axiosCanceler = new AxiosCanceler()

    // 请求拦截器配置处理
    this.axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
      // Check for ignoreCancelToken in custom headers or options
      const customHeaders = config.headers as any
      const ignoreCancelToken = customHeaders?.ignoreCancelToken
      const ignoreCancel =
        ignoreCancelToken !== undefined
          ? ignoreCancelToken
          : this.options.requestOptions?.ignoreCancelToken

      !ignoreCancel && axiosCanceler.addPending(config)
      if (isFunction(requestInterceptors)) config = requestInterceptors(config, this.options) as InternalAxiosRequestConfig
      return config
    }, undefined)

    // 请求拦截器错误捕获
    if (isFunction(requestInterceptorsCatch))
      this.axiosInstance.interceptors.request.use(undefined, requestInterceptorsCatch)

    // 响应结果拦截器处理
    this.axiosInstance.interceptors.response.use((res: AxiosResponse<any>) => {
      res && axiosCanceler.removePending(res.config)
      if (isFunction(responseInterceptors)) {
        res = responseInterceptors(res, this.options)
      }
      return res
    }, undefined)

    // 响应结果拦截器错误捕获
    if (isFunction(responseInterceptorsCatch))
      this.axiosInstance.interceptors.response.use(undefined, responseInterceptorsCatch)
  }
}