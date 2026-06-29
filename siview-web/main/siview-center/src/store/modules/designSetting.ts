// import type {
//   ICrumbsSetting,
//   IFooterSetting,
//   IHeaderSetting,
//   IMenuSetting,
//   IMultiTagsSetting,
// } from '/#/interface/design'
// import { defineStore } from 'pinia'
// import { store } from '@/store'
// import designSetting from '@/settings/designSetting'
// import { LightThemeColorEnum, DarkThemeColorEnum } from '@/enums'
// interface IDesignSettingState {
//   darkTheme: boolean //深色主题
//   appTheme: string //系统风格
//   appThemeList: string[] //系统内置风格
//   navMode: string //导航模式
//   navTheme: string //导航风格
//   headerSetting: IHeaderSetting //顶部设置
//   menuSetting: IMenuSetting //多标签
//   multiTagsSetting: IMultiTagsSetting //多标签
//   crumbsSetting: ICrumbsSetting //面包屑
//   footerSetting: IFooterSetting //页脚
// }

// interface IColorSetting {
//   project: string
//   role: string
//   org: string
//   deploy: string
//   device: string
//   terminal: string
//   product: string
//   dataPoint: string
//   alarmPoint: string
//   middlePoint: string
//   statisticPoint: string
//   constantPoint: string
// }

// interface ICommonColors {
//   primary: string
//   info: string
//   error: string
//   warning: string
//   default: string
//   success: string
// }

// const { themeSetting, headerSetting, footerSetting, menuSetting, multiTagsSetting, crumbsSetting } =
//   designSetting

// export const useDesignSettingStore = defineStore({
//   id: 'design-setting',
//   state: (): IDesignSettingState => ({
//     darkTheme: themeSetting.darkTheme,
//     appTheme: themeSetting.appTheme,
//     appThemeList: themeSetting.appThemeList,
//     navMode: themeSetting.navMode,
//     navTheme: themeSetting.navTheme,
//     headerSetting,
//     footerSetting,
//     menuSetting,
//     multiTagsSetting,
//     crumbsSetting,
//   }),
//   getters: {
//     getDarkTheme(): boolean {
//       return this.darkTheme
//     },
//     getAppTheme(): string {
//       return this.appTheme
//     },
//     getAppThemeList(): string[] {
//       return this.appThemeList
//     },
//     getColorSetting(): IColorSetting {
//       const commonColors = this.getCommonColors
//       return {
//         project: commonColors.info,
//         role: commonColors.warning,
//         org: commonColors.warning,
//         deploy: commonColors.warning,
//         product: commonColors.warning,
//         device: commonColors.success,
//         terminal: commonColors.error,
//         dataPoint: commonColors.info,
//         alarmPoint: commonColors.error,
//         middlePoint: commonColors.warning,
//         statisticPoint: 'aqua',
//         constantPoint: commonColors.success,
//       }
//     },
//     getCommonColors(): ICommonColors {
//       const isDark = this.getDarkTheme
//       return {
//         primary: isDark ? DarkThemeColorEnum.primaryColor : LightThemeColorEnum.primaryColor,
//         success: isDark ? DarkThemeColorEnum.successColor : LightThemeColorEnum.successColor,
//         error: isDark ? DarkThemeColorEnum.errorColor : LightThemeColorEnum.errorColor,
//         info: isDark ? DarkThemeColorEnum.infoColor : LightThemeColorEnum.infoColor,
//         warning: isDark ? DarkThemeColorEnum.warningColor : LightThemeColorEnum.warningColor,
//         default: isDark ? DarkThemeColorEnum.defaultColor : LightThemeColorEnum.defaultColor,
//       }
//     },
//     getNavMode(): string {
//       return this.navMode
//     },
//     getNavTheme(): string {
//       return this.navTheme
//     },
//     getHeaderSetting(): IHeaderSetting {
//       return this.headerSetting
//     },
//     getFooterSetting(): IFooterSetting {
//       return this.footerSetting
//     },
//     getMenuSetting(): IMenuSetting {
//       return this.menuSetting
//     },
//     getMultiTagsSetting(): IMultiTagsSetting {
//       return this.multiTagsSetting
//     },
//     getCrumbsSetting(): ICrumbsSetting {
//       return this.crumbsSetting
//     },
//   },
//   actions: {
//     setDarkTheme(value: boolean) {
//       this.darkTheme = value
//     },
//     setNavTheme(value: string): void {
//       this.navTheme = value
//     },
//   },
//   persist: {
//     paths: ['darkTheme'],
//     storage: localStorage,
//   },
// })

// // Need to be used outside the setup
// export function useDesignSettingWithOut() {
//   return useDesignSettingStore(store)
// }
