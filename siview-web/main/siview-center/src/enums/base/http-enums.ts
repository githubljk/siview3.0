export enum HttpStatusEnum {
  SUCCESS = 200,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  SERVER_ERROR = 500,
  UNAVAILABLE = 503,
  TIMEOUT = 504,
}

export enum ErrorMessageEnum {
  SUCCESS = '操作成功',
  UNAUTHORIZED = '未授权', //401
  FORBIDDEN = '禁止访问', //403
  NOT_FOUND = 'NOT FOUND', //404
  SERVER_ERROR = '服务器异常,请联系管理员', //500
  UNAVAILABLE = '服务器不可用', //503
  TIMEOUT = '网关超时', //504
  TOKEN_EXPIRED = '登录状态已过期,请重新登录',
}

/**
 * @description: 请求结果集
 */
export enum ResultEnum {
  //  原生HTTP状态码
  SUCCESS = '200',
  UNAUTHORIZED = '401',
  FORBIDDEN = '403',
  NOT_FOUND = '404',
  SERVER_ERROR = '500',
  UNAVAILABLE = '503',
  TIMEOUT = '504',

  /* A0001 用户端错误 一级宏观错误码 */

  /**
   * A0100 用户账户相关错误 二级宏观错误码
   */
  LOGIN_FAILED = 'A0100',
  USERNAME_CHECK_FAILED = 'A0110',
  USERNAME_EXIST = 'A0111',
  PASSWORD_CHECK_FAILED = 'A0120',
  PASSWORD_LENGTH_LESS = 'A0121',
  USERNAME_PASSWORD_MATCH_FAILED = 'A0122',
  REMOTE_OPERATION = 'A0123',
  CAPTCHA_NOT_FOUND = 'A0124',
  CAPTCHA_NOT_MATCH = 'A0125',

  /**
   * A0200 用户登录异常  二级宏观错误码
   */
  ACCOUNT_NOT_EXIST = 'A0201',
  ACCOUNT_FROZEN = 'A0202',
  ACCOUNT_CANCELLED = 'A0203',
  ACCOUNT_PASSWORD_ERROR = 'A0210',
  ACCOUNT_PASSWORD_ERROR_MORE = 'A0211',

  /**
   * A0300 访问权限异常 二级宏观错误码
   */
  AUTH_NONE = 'A0301',
  AUTH_DOING = 'A0302',
  AUTH_DENIED = 'A0303',
  AUTH_EXPIRED = 'A0310',
  IP_ILLEGAL = 'A0320',
  GATEWAY_DENIED = 'A0321',
  RSA_ERROR = 'A0341',
  INVALID_TOKEN = 'A0350',

  /**
   * A0400 无效的用户输入 二级宏观错误码
   */
  INPUT_INVALID = 'A0401',

  /**
   * A0500 用户请求错误 二级宏观错误码
   */
  REQUEST_FREQUENT = 'A0500',
  REQUEST_COUNT_MORE = 'A0501',
  CONCURRENT_REQUEST_COUNT_MORE = 'A0502',
  REQUEST_WAIT = 'A0503',
  WEBSOCKET_ERROR = 'A0504',
  WEBSOCKET_UNCONNECTED = 'A0505',

  /**
   * A0600 用户上传文件错误 二级宏观错误码
   */
  FILE_UPLOAD_TYPE_UNMATCHED = 'A0601',
  FILE_UPLOAD_SIZE_LARGE = 'A0602',

  PICTURE_UPLOAD_TYPE_UNMATCHED = 'A0603',
  PICTURE_UPLOAD_SIZE_LARGE = 'A0604',

  VIDEO_UPLOAD_TYPE_UNMATCHED = 'A0605',
  VIDEO_UPLOAD_SIZE_LARGE = 'A0606',

  /* B0001 系统执行错误 一级宏观错误码 */

  /**
   * B0100 系统容灾功能触发 二级宏观错误码
   */
  SYSTEM_LIMIT = 'B0101',
  SYSTEM_POWER_REDUCE = 'B0102',

  /**
   * B0200 系统资源异常 二级宏观错误码
   */
  SYSTEM_RESOURCES_EXHAUSTED = 'B0210',
  SYSTEM_DIST_EXHAUSTED = 'B0211',
  SYSTEM_MEMORY_EXHAUSTED = 'B0212',
  SYSTEM_CONNECT_POOL_EXHAUSTED = 'B0213',
  SYSTEM_THREAD_POOL_EXHAUSTED = 'B0214',
  SYSTEM_RESOURCES_ERROR = 'B0220',

  /* C0001 调用第三方服务异常 一级宏观错误码 */

  /**
   * C0100 中间件服务异常 二级宏观错误码
   */
  RPC_SERVER_ERROR = 'C0110',
  RPC_SERVER_NOT_FOUND = 'C0111',
  RPC_SERVER_UNREGISTERED = 'C0112',

  API_NOT_EXIST = 'C0113',

  CACHE_SERVER_ERROR = 'C0120',
  CACHE_KEY_LENGTH_MORE = 'C0121',
  CACHE_VALUE_LENGTH_MORE = 'C0122',
  CACHE_STORAGE_FULL = 'C0123',

  /**
   * C0200 第三系统执行超时 二级宏观错误
   */
  RPC_EXECUTE_TIMEOUT = 'C0210',
  CACHE_EXECUTE_TIMEOUT = 'C0220',
  DATABASE_EXECUTE_TIMEOUT = 'C0230',

  /**
   * 其他错误
   */
  NO_DEPLOY_AUTHORITY = '20058',
}

/**
 * @description: 请求方法
 */
export enum RequestEnum {
  GET = 'GET',
  POST = 'POST',
  PATCH = 'PATCH',
  PUT = 'PUT',
  DELETE = 'DELETE',
}

/**
 * @description:  常用的contentTyp类型
 */
export enum ContentTypeEnum {
  // json
  JSON = 'application/json;charset=UTF-8',
  // json
  TEXT = 'text/plain;charset=UTF-8',
  // form-data 一般配合qs
  FORM_URLENCODED = 'application/x-www-form-urlencoded;charset=UTF-8',
  // form-data  上传
  FORM_DATA = 'multipart/form-data;charset=UTF-8',
  // 流文件 下载
  OCTET_STREAM = 'application/octet-stream',
}

export enum ResponseTypeEnum {
  ArrayBuffer = 'arraybuffer',
  BLOB = 'blob',
  DOCUMENT = 'document',
  JSON = 'json',
  TEXT = 'text',
  STREAM = 'stream',
}

export enum ClientIdEnum {
  USER_SERVER = 'user-server',
  SIVIEW_CENTER = 'sium-center',
  SIRISK = 'sirik',
}

/**
 * 应用标识枚举
 * 统一管理所有应用的 appKey，避免硬编码
 */
export enum AppKeyEnum {
  /** 基座应用 siview-base */
  SIVIEW_BASE = 'siview-base',
  /** 子应用 siview-admin */
  SIVIEW_ADMIN = 'siview-admin',
}

