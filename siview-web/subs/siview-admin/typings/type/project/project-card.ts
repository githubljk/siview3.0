import type { ProjectInfo } from './project-info'

/** 项目卡片展示配置 */
export interface ProjectCardConfig {
  /** 卡片背景色（覆盖默认主题色） */
  bgColor?: string
  /** 卡片图标 */
  icon?: string
  /** 卡片徽标文本 */
  badge?: string
}

/** 项目卡片数据（展示用，包含项目信息和卡片配置） */
export interface ProjectCardData {
  /** 项目信息 */
  project: ProjectInfo
  /** 卡片展示配置 */
  config?: ProjectCardConfig
}
