import { debounce } from 'lodash-es'
import { getProjectInfoPage } from '@/api/project/project-info'
import type { ProjectInfo } from '/#/type/project'
import { PROJECT_CARD_PAGE_SIZE } from '@/enums'

/**
 * 项目卡片页面 Hook
 * 管理项目列表数据的加载、搜索、分页
 */
export function useProjectCard() {
  const loading = ref(false)
  const projectList = ref<ProjectInfo[]>([])
  const total = ref(0)
  const pageNum = ref(1)
  const pageSize = ref(PROJECT_CARD_PAGE_SIZE)
  const searchKeyword = ref('')

  /** 加载项目列表 */
  async function loadData() {
    loading.value = true
    try {
      const searchParams: Partial<ProjectInfo> = {}
      if (searchKeyword.value.trim()) {
        searchParams.name = searchKeyword.value.trim()
      }

      const { data } = await getProjectInfoPage(searchParams, {
        pageNum: pageNum.value,
        pageSize: pageSize.value,
      })
      projectList.value = data?.list || []
      total.value = data?.total || 0
    } catch (error) {
      console.error('[useProjectCard] 加载项目列表失败:', error)
      window.$message?.error('加载项目列表失败')
    } finally {
      loading.value = false
    }
  }

  /** 搜索（重置到第一页） */
  function handleSearch() {
    pageNum.value = 1
    loadData()
  }

  /** 防抖搜索输入 */
  const handleSearchInput = debounce(() => {
    handleSearch()
  }, 400)

  /** 重置搜索条件 */
  function handleReset() {
    searchKeyword.value = ''
    pageNum.value = 1
    loadData()
  }

  /** 切换页码 */
  function handlePageChange(page: number) {
    pageNum.value = page
    loadData()
  }

  /** 切换每页数量 */
  function handlePageSizeChange(size: number) {
    pageSize.value = size
    pageNum.value = 1
    loadData()
  }

  /** 总页数 */
  const pageCount = computed(() => Math.ceil(total.value / pageSize.value))

  return {
    loading,
    projectList,
    total,
    pageNum,
    pageSize,
    searchKeyword,
    pageCount,
    loadData,
    handleSearch,
    handleSearchInput,
    handleReset,
    handlePageChange,
    handlePageSizeChange,
  }
}
