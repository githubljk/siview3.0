import { ref, onScopeDispose, type Ref } from 'vue'
import { getBranchPreview, uploadBranchPreview } from '@/api/system/app-branch'
import { validateBranchPreviewFile, BRANCH_PREVIEW_MESSAGE } from '@/enums'

/** 分支预览图缓存 key */
function buildKey(appKey: string, branchId: string | number): string {
  return `${appKey}-${branchId}`
}

/**
 * 分支预览图 Hook
 * 封装 blob→objectURL、缓存、卸载释放、上传校验，供表单弹窗与卡片页共用
 */
export function useBranchPreview() {
  /** 预览图 objectURL 缓存，key = `${appKey}-${branchId}` */
  const previewUrlMap: Ref<Record<string, string>> = ref({})

  /** 释放指定 key 的 objectURL */
  function revokePreview(key: string): void {
    const url = previewUrlMap.value[key]
    if (url) {
      URL.revokeObjectURL(url)
      delete previewUrlMap.value[key]
    }
  }

  /** 释放全部缓存 */
  function disposeAll(): void {
    Object.keys(previewUrlMap.value).forEach(revokePreview)
  }

  /**
   * 加载预览图，返回 objectURL；无图或失败时返回 undefined
   */
  async function loadPreview(
    appKey: string,
    branchId: string | number
  ): Promise<string | undefined> {
    if (!appKey || !branchId) return undefined
    const key = buildKey(appKey, branchId)
    try {
      const blob = await getBranchPreview(appKey, branchId)
      if (blob instanceof Blob && blob.size > 0) {
        revokePreview(key)
        const url = URL.createObjectURL(blob)
        previewUrlMap.value = { ...previewUrlMap.value, [key]: url }
        return url
      }
    } catch (e) {
      console.warn(BRANCH_PREVIEW_MESSAGE.LOAD_FAIL, e)
    }
    return undefined
  }

  /**
   * 上传预览图：校验 → 上传 → 刷新缓存
   * @returns 是否上传成功
   */
  async function uploadPreview(
    appKey: string,
    branchId: string | number,
    file: File
  ): Promise<boolean> {
    const err = validateBranchPreviewFile(file)
    if (err) {
      window.$message?.error(err)
      return false
    }
    try {
      await uploadBranchPreview(appKey, branchId, file)
      window.$message?.success(BRANCH_PREVIEW_MESSAGE.UPLOAD_SUCCESS)
      await loadPreview(appKey, branchId)
      return true
    } catch (e) {
      console.error(BRANCH_PREVIEW_MESSAGE.UPLOAD_FAIL, e)
      window.$message?.error(BRANCH_PREVIEW_MESSAGE.UPLOAD_FAIL)
      return false
    }
  }

  // 组件作用域内自动释放
  onScopeDispose(disposeAll)

  return { previewUrlMap, loadPreview, uploadPreview, revokePreview, disposeAll }
}
