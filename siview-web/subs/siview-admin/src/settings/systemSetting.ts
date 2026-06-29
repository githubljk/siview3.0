import type { ISystemSettingState } from '/#/interface/system'
import { PasswordkeyEnum, DefaultPasswordEnum } from '@/enums'
/** 业务相关配置 */
const setting: ISystemSettingState = {
  // routerSetting: {
  //   //菜单权限模式 FIXED 前端固定路由  BACK 动态获取
  //   permissionMode: 'FIXED',
  //   //是否开启路由动画
  //   isPageAnimate: true,
  //   //路由动画类型
  //   pageAnimateType: 'zoom-fade',
  // },

  loginSetting: {
    defaultPassword: DefaultPasswordEnum.PASSWORD, // 用户默认登陆密码
    passwordSecretKey: PasswordkeyEnum.SAIC_SIVIEW_2026, // 密码加密key
  },
}

export default setting
