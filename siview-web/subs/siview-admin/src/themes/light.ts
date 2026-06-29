import { GlobalThemeOverrides } from 'naive-ui'
import { lighten } from '@/utils/common'
import { LightThemeColorEnum } from '@/enums'

// ============================================================
// 浅色主题辅助函数
// ============================================================

/** hover 状态颜色 */
const _hover = (color: string) => lighten(color, 5)
/** pressed 状态颜色 */
const _pressed = (color: string) => lighten(color, 6)
/** 边框样式 */
const _border = (color: string) => `1px solid ${color}`

// ============================================================
// 从枚举中获取主题色值
// ============================================================

const {
  primaryColor,
  warningColor,
  errorColor,
  successColor,
  tertiaryColor,
} = LightThemeColorEnum

// ============================================================
// Naive UI 浅色主题全局覆盖配置
// ============================================================

const lightThemeOverrides: Readonly<GlobalThemeOverrides> = {
  // --------------------------------------------------------
  // 通用配置
  // --------------------------------------------------------
  common: {
    primaryColor: primaryColor,
    primaryColorHover: _hover(primaryColor),
    primaryColorPressed: _pressed(primaryColor),
    primaryColorSuppl: primaryColor,
    // 页面背景色
    bodyColor: '#f0f2f5',
    // 卡片背景色
    cardColor: '#fff',
    // 弹窗背景色
    modalColor: '#fff',
    // 文字颜色
    textColor1: '#333',
    textColor2: '#666',
    textColor3: '#999999',
    textColorDisabled: '#c0c0c0',
    // 边框颜色
    borderColor: '#d9d9d9',
    dividerColor: '#e8e8e8',
  },

  // --------------------------------------------------------
  // 布局组件
  // --------------------------------------------------------
  Layout: {
    color: '#f0f2f5',
    siderColor: '#fff',
    headerColor: '#fff',
  },

  // --------------------------------------------------------
  // 菜单组件
  // --------------------------------------------------------
  Menu: {
    // normal 状态
    itemTextColor: '#333',
    itemIconColor: '#333',
    arrowColor: '#333',
    // hover 状态
    itemTextColorHover: primaryColor,
    itemIconColorHover: primaryColor,
    itemColorHover: '#e6f7ff',
    // active 状态
    itemTextColorActive: primaryColor,
    itemIconColorActive: primaryColor,
    itemColorActive: '#e6f7ff',
    itemColorActiveInverted: primaryColor,
    arrowColorActive: primaryColor,
    // active-hover 状态
    itemTextColorActiveHover: primaryColor,
    itemIconColorActiveHover: primaryColor,
    itemColorActiveHover: '#bae7ff',
    // child active 状态
    itemTextColorChildActive: primaryColor,
    itemIconColorChildActive: primaryColor,
    arrowColorChildActive: primaryColor,
  },

  // --------------------------------------------------------
  // 按钮组件
  // --------------------------------------------------------
  Button: {
    // primary 按钮
    colorPrimary: primaryColor,
    colorHoverPrimary: _hover(primaryColor),
    colorPressedPrimary: _pressed(primaryColor),
    textColorPrimary: '#fff',
    textColorHoverPrimary: '#fff',
    textColorPressedPrimary: '#fff',
    borderPrimary: _border(primaryColor),
    // success 按钮
    colorSuccess: successColor,
    colorHoverSuccess: _hover(successColor),
    colorPressedSuccess: _pressed(successColor),
    borderSuccess: _border(successColor),
    // warning 按钮
    colorWarning: warningColor,
    colorHoverWarning: _hover(warningColor),
    colorPressedWarning: _pressed(warningColor),
    borderWarning: _border(warningColor),
    // error 按钮
    colorError: errorColor,
    colorHoverError: _hover(errorColor),
    colorPressedError: _pressed(errorColor),
    borderError: _border(errorColor),
    // tertiary 按钮
    colorTertiary: tertiaryColor,
    textColorTertiary: '#333',
  },

  // --------------------------------------------------------
  // 输入框组件
  // --------------------------------------------------------
  Input: {
    color: '#fff',
    colorFocus: '#fff',
    textColor: '#333',
    textColorFocus: '#333',
    borderColor: '#d9d9d9',
    borderColorFocus: primaryColor,
    borderColorHover: primaryColor,
    placeholderColor: '#999999',
  },

  // --------------------------------------------------------
  // 卡片组件
  // --------------------------------------------------------
  Card: {
    color: '#fff',
    borderColor: '#e8e8e8',
    titleTextColor: '#333',
    textColor: '#666',
  },

  // --------------------------------------------------------
  // 表格组件
  // --------------------------------------------------------
  DataTable: {
    thColor: '#fafafa',
    tdColor: '#fff',
    thTextColor: '#333',
    tdTextColor: '#666',
    borderColor: '#e8e8e8',
  },

  // --------------------------------------------------------
  // 弹窗组件
  // --------------------------------------------------------
  Modal: {
    color: '#fff',
    textColor: '#333',
  },

  Dialog: {
    color: '#fff',
    textColor: '#333',
  },

  // --------------------------------------------------------
  // 加载条组件
  // --------------------------------------------------------
  LoadingBar: {
    colorLoading: primaryColor,
  },

  // --------------------------------------------------------
  // 面包屑组件
  // --------------------------------------------------------
  Breadcrumb: {
    itemTextColor: '#666',
    itemTextColorActive: primaryColor,
    itemTextColorHover: primaryColor,
  },

  // --------------------------------------------------------
  // 标签页组件
  // --------------------------------------------------------
  Tabs: {
    tabTextColorLine: '#666',
    tabTextColorActiveLine: primaryColor,
    tabTextColorHoverLine: primaryColor,
    barColor: primaryColor,
  },

  // --------------------------------------------------------
  // 消息提示组件
  // --------------------------------------------------------
  Message: {
    textColor: '#333',
  },
}

export default lightThemeOverrides
