import { defineStore } from 'pinia'
import { storage } from '@/utils/storage'
import { CacheEnum } from '@/enums'

// 长时间不操作默认锁屏时间
const initTime = 60 * 60
const { LOCK_INFO_KEY } = CacheEnum
const isLock = storage.get(LOCK_INFO_KEY, false)

export type ILockscreenState = {
  isLock: boolean // 是否锁屏
  lockTime: number
}

export const useLockscreenStore = defineStore({
  id: 'lockscreen',
  state: (): ILockscreenState => ({
    isLock: isLock === true, // 是否锁屏
    lockTime: isLock == 'true' ? initTime : 0,
  }),
  getters: {},
  actions: {
    getLock() {
      return storage.get(LOCK_INFO_KEY) && this.isLock
    },
    setLock(payload) {
      this.isLock = payload
      storage.set(LOCK_INFO_KEY, this.isLock)
    },
    setLockTime(payload = initTime) {
      this.lockTime = payload
    },
  },
})
