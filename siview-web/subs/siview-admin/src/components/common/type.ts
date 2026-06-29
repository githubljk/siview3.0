/**
 * 通用组件类型定义文件
 */

/**
 * 通用弹窗组件属性类型定义
 */
export interface CommonModalProps {
  visible: boolean
  title?: string
  width?: string | number
  height?: string | number
  showFooter?: boolean
  showClose?: boolean
  maskClosable?: boolean
  closable?: boolean
  loading?: boolean
}

/**
 * 通用弹窗组件事件类型定义
 */
export interface CommonModalEmits {
  (e: 'update:visible', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
  (e: 'close'): void
}
