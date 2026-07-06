import { ref, computed } from 'vue'

/**
 * 有界视差滚动 Hook
 *
 * 行为：
 * - scrollProgress 0→1：Hero 从完全可见到完全隐藏
 * - progress < 1 时内容区锁定滚动（contentScrollLocked = true）
 * - progress === 1（Hero 隐藏）时内容区可内部滚动
 * - 到达边界时 preventDefault 阻止穿透
 *
 * @param heroHeight Hero 高度（px），默认 400
 */
export function useBoundedParallax(_heroHeight = 400) {
  /** 0 = Hero 完全可见，1 = Hero 完全隐藏 */
  const scrollProgress = ref(0)

  /** Hero 透明度（1 - progress） */
  const heroOpacity = computed(() => 1 - scrollProgress.value)

  /** 内容区是否锁定滚动（progress < 1 时锁定） */
  const contentScrollLocked = computed(() => scrollProgress.value < 1)

  /** 单步滚动量（progress 增减幅度） */
  const SCROLL_STEP = 0.08

  /**
   * 滚轮事件处理
   * @param contentEl 内容区 DOM（用于判断是否在内容区内部滚动）
   */
  function onWheel(e: WheelEvent, contentEl?: HTMLElement | null) {
    const deltaY = e.deltaY
    // 向下滚动（deltaY > 0）
    if (deltaY > 0) {
      // Hero 未完全隐藏 → 继续 fade out
      if (scrollProgress.value < 1) {
        e.preventDefault()
        scrollProgress.value = Math.min(1, scrollProgress.value + SCROLL_STEP)
        return
      }
      // Hero 已隐藏：内容区内部滚动，到顶时放行让 Hero fade in
      if (contentEl && contentEl.scrollTop > 0) {
        // 内容区未到顶，正常滚动
        return
      }
      // 内容区到顶，继续向下 → 不阻止（progress 已是 1，无需变化）
      return
    }
    // 向上滚动（deltaY < 0）
    if (deltaY < 0) {
      // 内容区未到顶 → 正常内部滚动
      if (contentEl && contentEl.scrollTop > 0) {
        return
      }
      // 内容区到顶且 Hero 未完全显示 → fade in Hero
      if (scrollProgress.value > 0) {
        e.preventDefault()
        scrollProgress.value = Math.max(0, scrollProgress.value - SCROLL_STEP)
        return
      }
      // Hero 完全显示，继续向上 → 上边界锁定
      e.preventDefault()
    }
  }

  /**
   * 触摸移动事件处理（移动端，逻辑与 onWheel 对称）
   * @param deltaY 触摸 Y 方向位移
   * @param contentEl 内容区 DOM
   */
  function onTouchMove(deltaY: number, contentEl?: HTMLElement | null) {
    if (deltaY > 0) {
      // 向下滑动 = 向上滚动 = fade in
      if (scrollProgress.value > 0 && (!contentEl || contentEl.scrollTop <= 0)) {
        scrollProgress.value = Math.max(0, scrollProgress.value - SCROLL_STEP)
      }
    } else if (deltaY < 0) {
      // 向上滑动 = 向下滚动 = fade out
      if (scrollProgress.value < 1) {
        scrollProgress.value = Math.min(1, scrollProgress.value + SCROLL_STEP)
      }
    }
  }

  return {
    scrollProgress,
    heroOpacity,
    contentScrollLocked,
    onWheel,
    onTouchMove,
  }
}
