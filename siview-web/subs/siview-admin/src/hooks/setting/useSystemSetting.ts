import { systemSetting } from '@/settings'
export function useSystemSetting() {
  const { loginSetting } = systemSetting
  return {
    loginSetting,
  }
}
