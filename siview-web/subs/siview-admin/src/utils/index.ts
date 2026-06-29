import { removeDuplicate, removeMultipleSlash, replaceAll } from './common'

import { getImageUrl } from './url'

const utils = {
  removeDuplicate,
  removeMultipleSlash,
  replaceAll,
  getImageUrl,
}

// 挂载到window对象上
export default () => {
  window.$utils = utils
}
