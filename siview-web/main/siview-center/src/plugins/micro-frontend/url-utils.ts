/**
 * 子应用 entry URL 提取工具
 *
 * qiankun 的 entry 必须是 HTML 入口（不是某个具体路由路径）。
 * 后端给的 URL 可能是完整 URL，也可能带路径前缀。统一规则：
 *   1. 完整 URL（含协议）→ 取 `${protocol}//${host}/`
 *   2. 相对路径（`/...`）→ 拼当前 origin
 *   3. 其他格式 → 返回 null
 *
 * 不做"开发/生产"分支，不做硬编码端口映射。
 *
 * @module plugins/micro-frontend/url-utils
 */

/**
 * 提取 qiankun 可用的 entry URL
 * @param rawUrl 后端返回的原始 URL
 * @returns 形如 `http://host:port/` 的 entry，或 null
 */
export function extractEntryUrl(rawUrl: string | undefined | null): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null

  // 完整 URL
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
    try {
      const u = new URL(rawUrl)
      return `${u.protocol}//${u.host}/`
    } catch {
      return null
    }
  }

  // 相对路径
  if (rawUrl.startsWith('/')) {
    const origin = window.location.origin
    return `${origin}/`
  }

  return null
}
