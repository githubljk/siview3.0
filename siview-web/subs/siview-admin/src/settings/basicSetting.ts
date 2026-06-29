// import { ClientIdEnum, PasswordkeyEnum, DefaultPasswordEnum, AppKeyEnum } from '@/enums'


import { PasswordkeyEnum, DefaultPasswordEnum, AppKeyEnum } from '@/enums'

const setting = {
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
    // prefix: {
    //   '/sium': ClientIdEnum.SIVIEW_CENTER,
    //   '/user': ClientIdEnum.USER_SERVER,
    // },
  },
  appKeySetting: {
    'siview-base': AppKeyEnum.SIVIEW_BASE,
    'siview-admin': AppKeyEnum.SIVIEW_ADMIN,
  },

  loginSetting: {
    defaultPassword: DefaultPasswordEnum.PASSWORD, // 用户默认登陆密码
    passwordSecretKey: PasswordkeyEnum.SAIC_SIVIEW_2026, // 密码加密key
  },
}

export default setting
