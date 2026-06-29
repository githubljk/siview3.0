import { GlobalThemeOverrides } from 'naive-ui'
import { lighten } from '@/utils/common'
import { DarkThemeColorEnum } from '@/enums'

const _hover = (color: string) => {
  return lighten(color, 20)
}
const _pressed = (color: string) => {
  return lighten(color, 10)
}
const _border = (color: string) => {
  return `1px solid ${color}`
}
const _disabled = (color: string) => {
  return lighten(color, 4)
}

const {
  primaryColor,
  warningColor,
  errorColor,
  defaultColor,
  successColor,
  infoColor,
  tertiaryColor,
} = DarkThemeColorEnum

const darkThemeOverrides: Readonly<GlobalThemeOverrides> = {
  common: {
    // textColor1: '#fff',
    // textColor2: '#fff',
    // textColor3: '#fff',
    primaryColor: primaryColor,
    primaryColorHover: _hover(primaryColor),
    primaryColorPressed: _pressed(primaryColor),
    modalColor: '#18181c',
    // 页面背景色
    bodyColor: '#0f172a',
    // 卡片背景色
    cardColor: '#1e293b',
    // 文字颜色
    textColor1: '#e2e8f0',
    textColor2: '#94a3b8',
    textColor3: '#64748b',
    textColorDisabled: '#475569',
    // 边框颜色
    borderColor: 'rgba(56, 189, 248, 0.1)',
    dividerColor: 'rgba(56, 189, 248, 0.1)',
  },
  Layout: {
    color: '#0f172a',
    siderColor: '#0f172a',
    headerColor: '#1e293b',
  },
  Card: {
    color: '#1e293b',
    borderColor: 'rgba(56, 189, 248, 0.1)',
    titleTextColor: '#e2e8f0',
    textColor: '#94a3b8',
  },
  LoadingBar: {
    colorLoading: primaryColor,
  },
  Menu: {
    /** 非inverted start */
    // nomral
    itemTextColor: '#fff', // 菜单项目未选中时字体颜色
    itemIconColor: '#fff', // 菜单项目未选中时图标颜色
    arrowColor: '#fff', // 菜单项目未选中时箭头颜色
    // hover
    itemTextColorHover: '#fff', // 菜单项目hover时字体颜色
    itemIconColorHover: '#fff', // 菜单项目hover时菜单颜色
    itemColorHover: _hover(infoColor), // 菜单项目hover时底色
    // active
    itemTextColorActive: '#fff', // 菜单项目active时字体颜色
    itemIconColorActive: '#fff', // 菜单项目active时图标颜色
    itemColorActive: infoColor, // 菜单项目active时底色
    arrowColorActive: infoColor, // 菜单项目active时剪头颜色
    itemTextColorChildActive: infoColor, // 子菜单active时父菜单字体颜色
    itemIconColorChildActive: infoColor, // 子菜单active时父菜单图标颜色
    arrowColorChildActive: infoColor, // 子菜单active时父菜单箭头颜色
    // active-hover
    itemTextColorActiveHover: '#fff', // 菜单项目active+hover时字体颜色
    itemIconColorActiveHover: '#fff', // 菜单项目active+hover时图标颜色
    itemColorActiveHover: _hover(infoColor), // 菜单项目active+hover时底色
    arrowColorActiveHover: '#fff', // 菜单项目active+hover时剪头颜色
    itemTextColorChildActiveHover: '#fff', // 子菜单active+hover时父菜单字体颜色
    arrowColorChildActiveHover: '#fff', // 子菜单active+hover时父菜单剪头颜色
    itemIconColorChildActiveHover: '#fff', // 子菜单active+hover时父菜单图标颜色
    // collapse
    itemIconColorCollapsed: '#fff', // 菜单折叠+未选择时图标颜色
    itemColorActiveCollapsed: infoColor, // 菜单折叠+active时图标颜色
    /** 非inverted end */
    /** inverted start */
    // nomral
    itemTextColorInverted: '#fff', // 菜单项目未选中时字体颜色
    itemIconColorInverted: '#fff', // 菜单项目未选中时图标颜色
    arrowColorInverted: '#fff', // 菜单项目未选中时箭头颜色
    // hover
    itemTextColorHoverInverted: '#fff', // 菜单项目hover时字体颜色
    itemIconColorHoverInverted: '#fff', // 菜单项目hover时菜单颜色
    itemColorHoverInverted: _hover(infoColor), // 菜单项目hover时底色
    // active
    itemTextColorActiveInverted: '#fff', // 菜单项目active时字体颜色
    itemIconColorActiveInverted: '#fff', // 菜单项目active时图标颜色
    itemColorActiveInverted: infoColor, // 菜单项目active时底色
    arrowColorActiveInverted: infoColor, // 菜单项目active时剪头颜色
    itemTextColorChildActiveInverted: infoColor, // 子菜单active时父菜单字体颜色
    itemIconColorChildActiveInverted: infoColor, // 子菜单active时父菜单图标颜色
    arrowColorChildActiveInverted: infoColor, // 子菜单active时父菜单箭头颜色
    // active-hover
    itemTextColorActiveHoverInverted: '#fff', // 菜单项目active+hover时字体颜色
    itemIconColorActiveHoverInverted: '#fff', // 菜单项目active+hover时图标颜色
    itemColorActiveHoverInverted: _hover(infoColor), // 菜单项目active+hover时底色
    arrowColorActiveHoverInverted: '#fff', // 菜单项目active+hover时剪头颜色
    itemTextColorChildActiveHoverInverted: '#fff', // 子菜单active+hover时父菜单字体颜色
    arrowColorChildActiveHoverInverted: '#fff', // 子菜单active+hover时父菜单剪头颜色
    itemIconColorChildActiveHoverInverted: '#fff', // 子菜单active+hover时父菜单图标颜色
    // collapse
    itemIconColorCollapsedInverted: '#fff', // 菜单折叠+未选择时图标颜色
    itemColorActiveCollapsedInverted: infoColor, // 菜单折叠+active时图标颜色
    /** inverted end */
  },
  Button: {
    // default
    textColor: '#000000',
    textColorHover: '#fff',
    textColorDisabled: _disabled('#000000'),
    colorDisabled: _disabled('#fff'),
    color: defaultColor,
    colorHover: _hover(defaultColor),
    colorPressed: _pressed(defaultColor),
    textColorGhost: defaultColor,
    border: _border(defaultColor),
    // primary
    colorPrimary: primaryColor,
    colorPressedPrimary: _pressed(primaryColor),
    colorHoverPrimary: _hover(primaryColor),
    textColorGhostPrimary: primaryColor,
    textColorPrimary: '#fff',
    textColorHoverPrimary: '#fff',
    textColorPressedPrimary: '#fff',
    textColorFocusPrimary: '#fff',
    borderPrimary: _border(primaryColor),
    // success
    colorSuccess: successColor,
    colorPressedSuccess: _pressed(successColor),
    colorHoverSuccess: _hover(successColor),
    textColorGhostSuccess: successColor,
    borderSuccess: _border(successColor),
    // warning
    colorWarning: warningColor,
    colorPressedWarning: _pressed(warningColor),
    colorHoverWarning: _hover(warningColor),
    textColorGhostWarning: warningColor,
    borderWarning: _border(warningColor),
    // info
    colorInfo: infoColor,
    colorPressedInfo: _pressed(infoColor),
    colorHoverInfo: _hover(infoColor),
    textColorGhostInfo: infoColor,
    borderInfo: _border(infoColor),
    // error
    colorError: errorColor,
    colorPressedError: _pressed(errorColor),
    colorHoverError: _hover(errorColor),
    textColorGhostError: errorColor,
    borderError: _border(errorColor),
    // tertiary
    colorTertiary: tertiaryColor,
    colorTertiaryPressed: _pressed(tertiaryColor),
    colorTertiaryHover: _hover(tertiaryColor),
    textColorTertiary: 'black',
  },
  Tree: {
    nodeColorActive: _pressed(infoColor),
  },
}

export default darkThemeOverrides
