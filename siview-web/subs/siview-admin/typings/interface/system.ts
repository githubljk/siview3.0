import { PasswordkeyEnum, DefaultPasswordEnum } from '@/enums'
export interface ISystemSettingState {
  // 路由配置
  // routerSetting: IRouterSetting

  // 登陆配置
  loginSetting: {
    defaultPassword: DefaultPasswordEnum.PASSWORD // 用户默认登陆密码
    passwordSecretKey: PasswordkeyEnum.SAIC_SIVIEW_2026 // 密码加密key
  }
}

export interface IRouterSetting {
  //菜单权限模式 FIXED 前端固定路由  BACK 动态获取
  permissionMode: 'FIXED' | 'BACK'
  //是否开启路由动画
  isPageAnimate: boolean
  //路由动画类型
  pageAnimateType: string
}
