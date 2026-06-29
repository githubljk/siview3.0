import { basicSetting } from '@/settings'

export function useBasicSetting() {
  const { cacheSetting, httpSetting, loginSetting, appKeySetting } = basicSetting

  return {
    cacheSetting,
    httpSetting,
    loginSetting,
    appKeySetting
  }
}
