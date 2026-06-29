import type { TagView } from '/#/type/common'
import { defineStore } from 'pinia'
import { whiteList } from '@/router'
import { route2TagView } from '@/utils/route'

export type ITagsViewState = {
  tagList: TagView[]
}

//保留固定路由
function retainAffixTagView(tagViews: TagView[]) {
  return tagViews.filter(item => item.affix)
}

export const useTagsViewStore = defineStore({
  id: 'app-tags-view',
  state: (): ITagsViewState => ({
    tagList: [],
  }),
  getters: {
    getTagViews(): TagView[] {
      return this.tagList
    },
  },
  actions: {
    setTagViews(tagViews: TagView[]) {
      this.tagList = tagViews
    },

    // 添加标签页
    addTags(route: AppRouteRecordRaw): boolean {
      const tagView = route2TagView(route)
      if (whiteList.includes(tagView.name)) return false
      const exists = this.getTagViews
      const isExists =
        exists && exists.length > 0 ? exists.some(item => item.name === tagView.name) : false
      if (!isExists) {
        if (route.meta.affix) {
          exists.unshift(tagView)
        } else {
          exists.push(tagView)
        }
        this.setTagViews(exists)
        return true
      }
      return false
    },

    // 关闭左侧
    closeLeftTags(route: AppRouteRecordRaw): boolean {
      const selected = route2TagView(route)
      const exists = this.getTagViews
      const index = exists.findIndex(item => item.name === selected.name)
      if (index < 0) {
        return false
      }
      const newList = exists.filter((item, i) => i >= index || (item.affix ?? false))
      this.setTagViews(newList)
      return true
    },

    // 关闭右侧
    closeRightTags(route: AppRouteRecordRaw): boolean {
      const selected = route2TagView(route)
      const exists = this.getTagViews
      const index = exists.findIndex(item => item.name === selected.name)
      if (index < 0) {
        return false
      }
      const newList = exists.filter((item, i) => i <= index || (item.affix ?? false))
      this.setTagViews(newList)
      return true
    },

    // 关闭其他
    closeOtherTags(route: AppRouteRecordRaw): boolean {
      const selected = route2TagView(route)
      const exists = this.getTagViews
      const index = exists.findIndex(item => item.name === selected.name)
      if (index < 0) {
        return false
      }
      const newList = exists.filter(item => item.name === selected.name || (item.affix ?? false))
      this.setTagViews(newList)
      return true
    },

    // 关闭指定页面
    closeSingleTag(route: AppRouteRecordRaw) {
      const selected = route2TagView(route)
      const exists = this.getTagViews
      const index = exists.findIndex(item => item.name === selected.name)
      if (index < 0) {
        return false
      }
      exists.splice(index, 1)
      this.setTagViews(exists)
      return true
    },

    // 关闭全部
    closeAllTags() {
      const exists = this.getTagViews
      const newList = retainAffixTagView(exists)
      this.setTagViews(newList)
    },
  },
  persist: {
    paths: ['tagList'],
    storage: sessionStorage,
  },
})
