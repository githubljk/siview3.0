import { GlobalThemeOverrides } from 'naive-ui'

/**
 * 登录页专用主题配置（浅色风格）
 */
const loginThemeOverrides: Readonly<GlobalThemeOverrides> = {
  Input: {
    // 输入框背景色 - 白色
    color: '#fff',
    colorFocus: '#fff',
    colorFocusError: '#fff',
    colorFocusWarning: '#fff',
    // 输入文字颜色 - 深色
    textColor: '#333333',
    textColorFocus: '#333333',
    // 光标颜色
    caretColor: '#1890ff',
    // 边框 - 灰色边框
    border: '1px solid #d9d9d9',
    borderColor: '#d9d9d9',
    borderColorFocus: '#1890ff',
    borderColorHover: '#1890ff',
    // placeholder 颜色
    placeholderColor: '#999999',
    // 图标颜色
    iconColor: '#666666',
    iconColorHover: '#1890ff',
  },
}

export default loginThemeOverrides
