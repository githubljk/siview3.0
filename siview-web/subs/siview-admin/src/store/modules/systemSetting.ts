// import { defineStore } from 'pinia'
// import { store } from '@/store'
// // import systemSetting from '@/settings/systemSetting'

// // const { routerSetting } = systemSetting

// interface ISystemSettingState {
//   permissionMode: string //权限模式
//   isPageAnimate: boolean //是否开启路由动画
//   pageAnimateType: string //路由动画类型
// }

// export const useSystemSettingStore = defineStore({
//   id: 'system-setting',
//   state: (): ISystemSettingState => ({
//     permissionMode: routerSetting.permissionMode, //权限模式
//     isPageAnimate: routerSetting.isPageAnimate, //是否开启路由动画
//     pageAnimateType: routerSetting.pageAnimateType, //路由动画类型
//   }),
//   getters: {
//     getIsMobile() {
//       return /Mobi/i.test(navigator.userAgent)
//     },
//     getPermissionMode(): string {
//       return this.permissionMode
//     },
//     getIsPageAnimate(): boolean {
//       return this.isPageAnimate
//     },
//     getPageAnimateType(): string {
//       return this.pageAnimateType
//     },
//   },
//   actions: {},
// })

// // Need to be used outside the setup
// export function useSystemSettingStoreWithOut() {
//   return useSystemSettingStore(store)
// }
