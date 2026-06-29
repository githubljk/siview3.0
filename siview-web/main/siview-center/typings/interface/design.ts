export interface IDesignSettingState {
  /** 主题风格 */
  themeSetting: IThemeSetting
  //顶部设置
  headerSetting: IHeaderSetting
  //菜单设置
  menuSetting: IMenuSetting
  //多标签
  multiTagsSetting: IMultiTagsSetting
  //面包屑
  crumbsSetting: ICrumbsSetting
  //页脚
  footerSetting: IFooterSetting
}

export interface IThemeSetting {
  //导航模式 vertical 左侧菜单模式 horizontal 顶部菜单模式
  navMode: 'vertical' | 'horizontal'
  //导航风格 dark 暗色侧边栏 light 白色侧边栏 header-dark 暗色顶栏
  navTheme: 'light' | 'dark' | 'header-dark'
  //深色主题
  darkTheme: boolean
  //系统主题色
  appTheme: string
  //系统内置主题色列表
  appThemeList: string[]
}

export interface IHeaderSetting {
  bgColor: string
  fixed: boolean
  isReload: boolean
}

export interface IFooterSetting {
  show: boolean
}

export interface IMenuSetting {
  noMenuWidth: number
  collapsedWidth: number
  menuWidth: number
  fixed: boolean
  mixMenu: boolean
  collapsed: boolean
  mobileWidth: number
}

export interface ICrumbsSetting {
  show: boolean
  showIcon: boolean
}

export interface IMultiTagsSetting {
  bgColor: string
  fixed: boolean
  show: boolean
}
