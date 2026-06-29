import { AppKeyEnum, ClientIdEnum } from '@/enums'

const setting = {
  clientId: 'sium-center',
  /** 切换路由时,是否进行请求的间隔时间(秒),不需要 */
  intervalSetting: {
    userinfo: 60 * 60 * 1000,
    menu: 60 * 60 * 1000,
    app: 60 * 60 * 1000,
  },
  cacheSetting: {
    token: {
      timeout: 24 * 60 * 60 * 7,
    },
    loginSign: {
      timeout: 24 * 60 * 60 * 7,
    },
  },
  httpSetting: {
    timeout: 5 * 1000, // 请求时长
    prefix: {
      '/sium': ClientIdEnum.SIVIEW_CENTER,
      '/user': ClientIdEnum.USER_SERVER,
    },
  },
  mockSetting: {
    timeout: 500,
  },
  routerSetting: {
    base: '/sirisk',
  },
  appKeySetting: {
    'siview-base': AppKeyEnum.SIVIEW_BASE,
  },
}

export default setting
