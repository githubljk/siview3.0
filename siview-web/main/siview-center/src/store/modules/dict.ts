import type { SysDictData } from '/#/type/system'
import { defineStore } from 'pinia'
import { store } from '@/store'
import { getDictMapListByDictTypes } from '@/api/system/dict-data'
import { DictTypeEnum } from '@/enums'

export interface IDictState {
  dicts: Map<string, SysDictData[]>
}

export const useDictStore = defineStore({
  id: 'dict',
  state: (): IDictState => ({
    dicts: new Map(),
  }),
  getters: {
    getDicts(): Map<string, SysDictData[]> {
      return this.dicts
    },
  },
  actions: {
    setDicts(dicts: { [dictType: string]: SysDictData[] }) {
      for (const key in dicts) {
        this.dicts.set(key, dicts[`${key}`])
      }
    },
    deleteDicts(dictTypes: string[]) {
      for (const type in dictTypes) {
        this.dicts.delete(type)
      }
    },
    clearDicts() {
      this.dicts.clear()
    },
    async requestDicts(...dictTypes: DictTypeEnum[]): Promise<{ [dictType: string]: SysDictData[] }> {
      try {
        const res = await getDictMapListByDictTypes(dictTypes)
        if (!res.success) return {}
        this.setDicts(res.data || {})
        return res.data || {}
      } catch (error) {
        // 字典接口失败不应抛出未捕获异常，否则会污染调用方（如 useDict 在 setup
        // 内 fire-and-forget 调用，未捕获 reject 会触发 unhandled rejection）。
        // 返回空对象，让调用方按"无字典"渲染。
        console.error('[dictStore] requestDicts 失败:', error)
        return {}
      }
    },
  },
})

// Need to be used outside the setup
export function useDictStoreWithOut() {
  return useDictStore(store)
}
