import type { CreateAxiosOptions, RequestOptions } from '/#/interface/http'
import type { AxiosResponse } from 'axios'
import { AxiosTransform } from '@/class/AxiosTransform'
import { isString, isUrl } from '@/utils/is/'
import { setObjToUrlParams } from '@/utils/url'
import { ResultEnum, RequestEnum, HttpStatusEnum, ErrorMessageEnum, AppKeyEnum } from '@/enums'
import { joinTimestamp, formatRequestDate } from './util'
import { toLoginPage } from '@/router'
import { assign, find, omit } from 'lodash-es'
import { useBasicSetting, useUserInfo, useGlobSetting } from '@/hooks'

const { prodMock } = useGlobSetting()
const { httpSetting, appKeySetting } = useBasicSetting()

/**
 * @description: 数据处理，方便区分多种处理方式
 */
const transform: AxiosTransform = {
  /**
   * @description: 请求之前处理config
   */
  beforeRequestHook: (config, options) => {
    const { apiUrl, joinPrefix, joinParamsToUrl, formatDate, joinTime = true, urlPrefix } = options

    // 重写url
    if (config.url) {
      const isUrlStr = isUrl(config.url)
      if (!isUrlStr) {
        if (joinPrefix) config.url = `${urlPrefix}${config.url}`
        if (apiUrl && isString(apiUrl)) config.url = `${apiUrl}${config.url}`
      }
    }

    const params = config.params || {}
    const data = config.data || false
    if (config.method?.toUpperCase() === RequestEnum.GET) {
      if (!isString(params)) {
        // 给 get 请求加上时间戳参数，避免从缓存中拿数据。
        config.params = Object.assign(params || {}, joinTimestamp(joinTime, false))
      } else {
        // 兼容restful风格
        config.url = config.url + params + `${joinTimestamp(joinTime, true)}`
        config.params = undefined
      }
    } else {
      if (!isString(params)) {
        formatDate && formatRequestDate(params)
        if (Reflect.has(config, 'data') && config.data) {
          config.data = data
          config.params = params
        } else {
          config.data = params
          config.params = undefined
        }
        if (joinParamsToUrl) {
          config.url = setObjToUrlParams(
            config.url as string,
            Object.assign({}, config.params, config.data)
          )
        }
      } else {
        // 兼容restful风格
        config.url = config.url + params
        config.params = undefined
      }
    }
    return config
  },

  /**
   * @description: 请求失败处理
   */
  // requestCatch: (error: any) => {
  //   return Promise.reject(error);
  // },

  /**
   * @description: 请求拦截器处理
   */
  requestInterceptors: (config, options) => {
    // 请求之前添加token
    const { requestOptions, url } = config as CreateAxiosOptions
    if (false === requestOptions?.withToken || !url) return config
    // const clientId = getClientIdByUrl(url, prefixUrl);
    // if (!clientId) return config;
    const { getToken } = useUserInfo()
    const appKey = appKeySetting[AppKeyEnum.SIVIEW_BASE] // 基座应用 appKey
    const token = getToken(appKey)
    console.log('Token Debug Info:', {
      appKey,
      tokenExists: !!token,
      tokenLength: token ? token.length : 0,
      url,
      requestOptions,
    })

    if ((config as CreateAxiosOptions)?.requestOptions?.withToken !== false) {
      if (!token && !prodMock) {
        console.error('Token获取失败 - 请检查登录状态', {
          appKey,
          allTokens: useUserInfo().getUserInfo,
          localStorageKeys: Object.keys(localStorage).filter(k => k.includes('TOKEN')),
        })
        throw new Error('Token获取失败')
      }
      // jwt token
      const authConfig = config as CreateAxiosOptions
      if (authConfig.headers) {
        authConfig.headers.Authorization = options.authenticationScheme
          ? `${options.authenticationScheme} ${token}`
          : token
      }
    }
    return config
  },

  /**
   * @description: 请求之前的拦截器错误处理
   */
  // requestInterceptorsCatch: (error) => {
  // console.error("RequestInterceptorsCatch: ", error)
  // },

  /**
   * @description: 响应错误处理
   */
  responseInterceptorsCatch: (error: any) => {
    console.error('ResponseInterceptorsCatch', error.response);
    const res = error.response
    // 检查请求配置是否禁用了错误提示
    const requestOptions = res?.config?.requestOptions
    handleHttpError(res)
    if (requestOptions?.showErrorMessage === false) return


  },

  /**
   * @description: 响应拦截器
   */
  responseInterceptors: (res: AxiosResponse, options: CreateAxiosOptions) => {
    console.log('ResponseInterceptors', res);
    if (!options.requestOptions?.transformResponse) return res
    if (!res?.data) {
      return assign(res, {
        status: HttpStatusEnum.SERVER_ERROR,
        data: {
          code: ResultEnum.SERVER_ERROR,
          success: false,
          message: ErrorMessageEnum.SERVER_ERROR,
        },
      })
    }
    // Blob 类型响应不做 JSON 处理
    if (res.data instanceof Blob) return res
    else {
      res.data.success = ResultEnum.SUCCESS == res.data?.code
    }

    console.log('API Response:', {
      url: res.config?.url,
      status: res.status,
      success: res.data.success,
      code: res.data.code,
      message: res.data.message,
    })

    return res
  },

  /**
   * @description: 响应数据处理
   */
  transformResponseData: (res: AxiosResponse, options: RequestOptions): any => {
    if (!res?.data)
      return {
        success: false,
      }
    // Blob 类型响应直接返回，不做 JSON 处理
    if (res.data instanceof Blob) return res.data
    //* 这里设置默认值
    const {
      showSuccessMessage = false,
      showErrorMessage = true,
      defaultErrorMessage = ErrorMessageEnum.SERVER_ERROR,
      defaultSuccessMessage = ErrorMessageEnum.SUCCESS,
      transformResponse = true,
      returnNativeResponse = false,
    } = options

    // 不进行任何处理，直接返回
    if (!transformResponse) return res.data

    const { msg, message, success } = res.data

    // 统一message & 自定义错误处理
    if (success) {
      res.data = assign(omit(res.data, ['msg', 'message']), {
        message: msg || message || defaultSuccessMessage,
      })
    } else {
      res.data = assign(omit(res.data, ['msg', 'message']), {
        message: msg || message || defaultErrorMessage,
      })
    }

    console.log('HttpResponse', res.data)
    // show message
    if (success && showSuccessMessage) window.$message.success(res.data.message)
    if (!success && showErrorMessage) {
      handleCustomError(res)
      console.log(' window.$message', window.$message)
      window.$message.error(res.data.message)
    }
    // 是否返回原生响应头 比如：需要获取响应头时使用该属性
    return returnNativeResponse ? res : res.data
  },
}

function handleHttpError(res: AxiosResponse) {
  const { status } = res
  if (HttpStatusEnum.SUCCESS === status) return
  let message = ''

  console.error('HTTP Error Details:', {
    status,
    url: res.config?.url,
    method: res.config?.method,
    hasToken: !!res.config?.headers?.Authorization,
    tokenPrefix: res.config?.headers?.Authorization
      ? String(res.config?.headers?.Authorization).substring(0, 15)
      : undefined,
  })

  if (HttpStatusEnum.UNAUTHORIZED === status) {
    message = ErrorMessageEnum.UNAUTHORIZED
    console.error('Unauthorized Error - Token可能过期或无效')
    // 401 错误才跳转登录页，其他错误只显示消息
    toLoginPage()
  } else if (HttpStatusEnum.FORBIDDEN === status) {
    message = '无权限访问该接口'
    console.error('Forbidden Error - 无权限访问:', res.config?.url)
    // 403 错误不跳转页面，只显示错误消息，让用户继续使用页面
  } else if (HttpStatusEnum.NOT_FOUND === status) {
    message = ErrorMessageEnum.NOT_FOUND  // 404 错误不跳转页面
    return
  } else if (HttpStatusEnum.SERVER_ERROR === status) {
    message = ErrorMessageEnum.SERVER_ERROR
  } else if (HttpStatusEnum.TIMEOUT === status) {
    message = ErrorMessageEnum.TIMEOUT
  }
  if (message) window.$message.error(message)
}

/**
 * 自定义HTTP错误码处理
 * @param error
 * @returns 是否处理
 */
function handleCustomError(res: AxiosResponse) {
  const { config, data } = res
  if (!data?.code) return
  const code = data.code

  if (
    [
      ResultEnum.UNAUTHORIZED,
      ResultEnum.INVALID_TOKEN,
      ResultEnum.ACCOUNT_NOT_EXIST,
      ResultEnum.ACCOUNT_FROZEN,
      ResultEnum.ACCOUNT_CANCELLED,
      ResultEnum.INVALID_TOKEN,
    ].includes(code)
  ) {
    toLoginPage()
    return
  }
  if (ResultEnum.AUTH_EXPIRED === code) {
    const { url, prefixUrl } = config as CreateAxiosOptions
    if (!url) return
    const clientId = getClientIdByUrl(url, prefixUrl)
    if (!clientId) return
    // const { freshToken } = useUserInfo()
    // freshToken(clientId)?.then(res => {
    //   if (res === undefined) return
    //   else if (res) {
    //     window.$message.info('令牌刷新成功,请重新尝试操作')
    //   } else {
    //     window.$message.error('令牌刷新失败,请重新登录')
    //     toLoginPage()
    //   }
    // })
  }
}

function getClientIdByUrl(url: string, prefixUrl?: string) {
  const realUrl = prefixUrl ? url.substring(prefixUrl.length) : url
  return find(httpSetting.prefix, (_clientId, prefix) => realUrl.startsWith(prefix) || false)
}

export default transform
