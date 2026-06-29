import { AppStatusEnum } from '@/enums'
export interface IAppInst<T> {
  info: T
  status: AppStatusEnum
  data: Recordable
  url?: string
  cache: Recordable
  register: PromiseFn<boolean, IAppInst<T>>
  load: (container: string, data: Recordable, ...argus: any[]) => Promise<void>
  unload: NoArguFn
  addEventListener: (lifecycle: string, handler: Fn) => void
  removeEventListener: (lifecycle: string, handler: Fn) => void
  addCache: (record: Recordable) => void
  deleteCache: (key?: string) => void
  getCache: (key?: string) => any
}
