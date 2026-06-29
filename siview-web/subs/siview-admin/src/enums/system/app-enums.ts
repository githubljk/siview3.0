export enum AppTypeEnum {
  SYSTEM = 0,
  PROJECT = 1,
}

// export enum AppFrameEnum {
//   MICRO_APP = 0,
//   QIANKUN = 1,
// }

export enum AppStatusEnum {
  UNLOAD = 0,
  LOADING = 1,
  LOADED = 2,
  CHECKING = 3,
  READY = 4,
  ERROR = 5,
}

export enum isPublic {
  PRIVATE = 0,
  PUBLIC = 1,
}

// export enum SubscriptionPermissionEnum {
//   READ = 0,
//   WRITE = 1,
// }
export enum BasePathEnum {
  PROJECT = 'projects',
  APP = 'apps',
}

// export enum AppMethodTypeEnum {
//   SYSTEM = 0,
//   HTTP_REQUEST = 1,
// }

// export enum AppHttpMethodEnum {
//   GET = 0,
//   POST = 1,
// }

export enum AppDataEnum {
  BASE_ROUTE = 'baseRoute',
  TOKEN = 'token',
  USERINFO = 'userInfo',
  LOGIN_SIGN = 'loginSign',
  MENUS = 'appMenus',
  APP_INFO = 'appInfo',
  USER_LIST = 'userList',
  WEBSOCKET_URL = 'websocketUrl',
}

export enum AppMethodEnum {
  REFRESH_TOKEN = 'refreshToken',
  UPDATE_USER_INFO = 'updateUserInfo',
  UPDATE_MENUS = 'updateMenus',
  UPDATE_APPS = 'updateApps',
  UPDATE_USER_LIST = 'updateUserList',
  LOGOUT = 'logout',
  ROUTE_JUMP = 'routeJump',
  TO_ROOT_PAGE = 'toRootPage',
  TO_LOGIN_PAGE = 'toLoginPage',
  SET_GLOBAL = 'setGlobal',
}
