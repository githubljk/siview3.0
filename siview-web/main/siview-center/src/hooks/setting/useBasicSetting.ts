import { basicSetting } from '@/settings'

export function useBasicSetting() {
  const { cacheSetting, httpSetting, mockSetting, routerSetting, appKeySetting } = basicSetting
  return {
    cacheSetting,
    httpSetting,
    mockSetting,
    routerSetting,
    appKeySetting,
  }
  // const { httpSetting, appKeySetting } = basicSetting
  // return {
  //   httpSetting,

  //   appKeySetting,
  // }
}
