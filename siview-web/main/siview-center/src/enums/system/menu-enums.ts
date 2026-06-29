export enum MenuTypeEnum {
  DICT = 0,      // 目录
  MENU = 1,      // 菜单
  BUTTON = 2,    // 按钮
  WINDOW = 3,    // 窗口
}

export enum VisibleEnum {
  VISIBLE = 0,     // 显示
  INVISIBLE = 1,   // 隐藏
}

export enum IsCacheEnum {
  CACHE = 0,       // 缓存
  NO_CACHE = 1,    // 不缓存
}

export enum IsFrameEnum {
  FRAME = 0,       // 外链
  NO_FRAME = 1,    // 非外链
}

/** 未分类菜单Tab名称 */
export const UNCLASSIFIED_MENU_LABEL = '未分类'

/** 菜单应用Tab数据结构 */
export interface MenuAppTab {
  /** appKey，undefined表示未分类 */
  key: string | undefined
  /** 显示名称 */
  label: string
}
