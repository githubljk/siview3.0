import { getProjectInfoDetail, getProjectPreviewImage } from '@/api/project-admin/project-info'
import { useProjectCoreStoreWithOut } from '@/store/modules/project-core'


/**
 * 项目详情页 Hook
 * 负责拉取项目详情和 Hero 预览图，状态写入 project-core store
 */
export function useProjectCore() {
  const store = useProjectCoreStoreWithOut()

  /** 响应式引用，绑定 store 状态 */
  const projectDetail = computed(() => store.detail)
  const projectSign = computed(() => store.getProjectSign)
  const heroUrl = computed(() => store.heroUrl)
  const loading = computed(() => store.loading)
  const error = computed(() => store.error)

  /** 拉取项目详情 */
  async function loadDetail(sign: string) {
    if (!sign) {
      store.setError('项目标识缺失')
      return
    }
    store.setProjectSign(sign)
    store.setLoading(true)
    store.setError('')

    try {
      const { data } = await getProjectInfoDetail(sign)
      store.setDetail(data || null)
    } catch (err) {
      console.error('[useProjectCore] 加载项目详情失败:', err)
      store.setError('加载项目详情失败')
      store.setDetail(null)
    } finally {
      store.setLoading(false)
    }

    // 详情拉取后并行拉取 Hero 预览图（不阻塞详情展示）
    loadHeroImage(sign)
  }

  /** 拉取 Hero 预览图并转为 objectURL */
  async function loadHeroImage(sign: string) {
    store.clearHeroUrl()
    try {
      const blob = await getProjectPreviewImage(sign)
      if (blob && blob.size > 0) {
        store.setHeroUrl(URL.createObjectURL(blob))
      }
    } catch (err) {
      console.error('[useProjectCore] 加载预览图失败:', err)
      // 预览图失败不阻塞页面，heroUrl 为空时显示兜底背景
    }
  }

  /** 设定当前项目标识（进入项目时调用，后续 /core 请求会自动携带该标识） */
  function setProjectSign(sign: string) {
    store.setProjectSign(sign)
  }

  /** 重置状态（离开页面时调用） */
  function resetState() {
    store.reset()
  }

  return {
    projectDetail,
    projectSign,
    heroUrl,
    loading,
    error,
    loadDetail,
    setProjectSign,
    resetState,

  }
}
