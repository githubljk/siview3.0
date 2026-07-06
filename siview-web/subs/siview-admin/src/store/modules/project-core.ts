import type { ProjectInfo } from '/#/type/project'
import { defineStore } from 'pinia'
import { createStorage } from '@/utils/storage'
import { PROJECT_SIGN_HEADER } from '@/enums/project/project-core-enums'
export interface ProjectCoreState {
  /** 项目详情数据 */
  detail: ProjectInfo | null
  /** Hero 预览图 objectURL */
  heroUrl: string
  /** 加载中 */
  loading: boolean
  /** 错误信息 */
  error: string
  /** 当前项目标识（响应式，驱动 getProjectSign getter） */
  projectSign: string
}

// 本地存储
const Storage = createStorage({ storage: localStorage })

export const useProjectCoreStore = defineStore({
  id: 'project-core',
  persist: false,
  state: (): ProjectCoreState => ({
    detail: null,
    heroUrl: '',
    loading: false,
    error: '',
    // 初始化时从 localStorage 读取，保证刷新后仍能恢复
    projectSign: Storage.get(PROJECT_SIGN_HEADER) || '',
  }),
  actions: {
    setProjectSign(projectSign: string | null) {
      // 同步更新响应式 state，使 getProjectSign getter 失效缓存
      this.projectSign = projectSign || ''
      Storage.set(PROJECT_SIGN_HEADER, projectSign)
    },
    setDetail(detail: ProjectInfo | null) {
      this.detail = detail
    },
    setHeroUrl(url: string) {
      this.heroUrl = url
    },
    setLoading(loading: boolean) {
      this.loading = loading
    },
    setError(error: string) {
      this.error = error
    },
    /** 清理旧的 objectURL，避免内存泄漏 */
    clearHeroUrl() {
      if (this.heroUrl) {
        URL.revokeObjectURL(this.heroUrl)
        this.heroUrl = ''
      }
    },
    /** 重置全部状态（离开页面时调用） */
    reset() {
      this.clearHeroUrl()
      this.setProjectSign(null)
      this.detail = null
      this.loading = false
      this.error = ''
    },
  },
  getters: {
    /** 当前项目标识（依赖响应式 state.projectSign，setProjectSign 后会自动更新） */
    getProjectSign(): string {
      return this.projectSign
    },
  }
})

/** 在 setup 外使用（需 pinia 已初始化） */
export function useProjectCoreStoreWithOut() {
  const pinia = (window as any).__PINIA__
  if (!pinia) {
    throw new Error('Pinia store not initialized. Make sure setupStore is called before using store outside setup.')
  }
  return useProjectCoreStore(pinia)
}
