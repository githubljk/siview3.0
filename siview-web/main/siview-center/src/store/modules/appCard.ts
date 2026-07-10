import { defineStore } from 'pinia'
import { store } from '@/store'
import { BranchFilterModeEnum } from '@/enums'

/** 应用卡片展示状态 */
export interface IAppCardState {
  /** 分支过滤模式:主分支 / 普通分支 */
  branchFilterMode: BranchFilterModeEnum
}

export const useAppCardStore = defineStore({
  id: 'app-card',
  state: (): IAppCardState => ({
    branchFilterMode: BranchFilterModeEnum.MAIN,
  }),
  getters: {
    getBranchFilterMode(): BranchFilterModeEnum {
      return this.branchFilterMode
    },
    /** 当前是否主分支模式 */
    isMainMode(): boolean {
      return this.branchFilterMode === BranchFilterModeEnum.MAIN
    },
  },
  actions: {
    setBranchFilterMode(mode: BranchFilterModeEnum) {
      this.branchFilterMode = mode
    },
    /** 主分支 ↔ 普通分支 切换 */
    toggleBranchFilter() {
      this.branchFilterMode =
        this.branchFilterMode === BranchFilterModeEnum.MAIN
          ? BranchFilterModeEnum.NORMAL
          : BranchFilterModeEnum.MAIN
    },
  },
})

/** 组合式外部入口(store 还未注入 app 时使用) */
export function useAppCardStoreWithOut() {
  return useAppCardStore(store)
}
