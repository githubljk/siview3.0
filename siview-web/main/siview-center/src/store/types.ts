import { IAsyncRouteState } from '@/store/modules/asyncRoute'
import { IUserState } from '@/store/modules/user'
import { ILockscreenState } from '@/store/modules/lockscreen'
import { ITagsViewState } from '@/store/modules/tagsView'

export interface IStore {
  asyncRoute: IAsyncRouteState
  user: IUserState
  lockscreen: ILockscreenState
  tagsView: ITagsViewState
  count: number
}
