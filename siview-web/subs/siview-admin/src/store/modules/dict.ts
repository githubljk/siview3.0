import type { SysDictData } from '/#/type/system'
import { defineStore } from 'pinia'
import { store } from '@/store'
import { getDictMap } from '@/api/system/dict-data'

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
    async requestDicts(...dictTypes: string[]): Promise<{ [dictType: string]: SysDictData[] }> {
      const res = await getDictMap(dictTypes)
      if (!res.success) return {}
      this.setDicts(res.data || {})
      return res.data || {}
    },
  },
})

// Need to be used outside the setup
export function useDictStoreWithOut() {
  return useDictStore(store)
}
