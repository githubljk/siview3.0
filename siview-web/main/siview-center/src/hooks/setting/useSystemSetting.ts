// import { useSystemSettingStore } from '@/store'
import { systemSetting } from '@/settings'
export function useSystemSetting() {
  // const systemeStore = useSystemSettingStore()

  const { loginSetting } = systemSetting

  // const getIsPageAnimate = computed(() => systemeStore.getIsPageAnimate)
  // const getPageAnimateType = computed(() => systemeStore.getPageAnimateType)
  // const getIsMobile = computed(() => systemeStore.getIsMobile)

  return {
    // getIsPageAnimate,
    // getPageAnimateType,
    // getIsMobile,
    loginSetting,
  }
}
