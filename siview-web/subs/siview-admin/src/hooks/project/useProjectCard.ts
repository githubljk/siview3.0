import { listCurrentUserProject } from '@/api/project-admin/project-info'
import type { ProjectInfo } from '/#/type/project'

/**
 * 项目卡片页面 Hook
 * 加载当前用户可访问的项目列表
 */
export function useProjectCard() {
  const loading = ref(false)
  const projectList = ref<ProjectInfo[]>([])

  /** 加载当前用户可访问的项目列表 */
  async function loadData() {
    loading.value = true
    try {
      const { data } = await listCurrentUserProject()
      projectList.value = data || []
    } catch (error) {
      console.error('[useProjectCard] 加载项目列表失败:', error)
      window.$message?.error('加载项目列表失败')
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    projectList,
    loadData,
  }
}
