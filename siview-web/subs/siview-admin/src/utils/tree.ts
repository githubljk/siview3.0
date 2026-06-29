import type { TreeOption, TreeSelectOption } from 'naive-ui'
import type { Key } from 'naive-ui/lib/tree/src/interface'
import type { VNodeChild } from 'vue'
import { assign, cloneDeep, forEach, isArray, isEmpty } from 'lodash-es'

type CustomTreeOption = TreeOption | TreeSelectOption

/**
 * 创建树形结构数据
 * @param params
 * @returns
 */
export function createTreeOptions<T>(params: {
  list: T[]
  keyField?: string
  parentKeyField?: string
  renderKey?: (item: T) => Key | undefined
  renderLabel?: (item: T) => string | VNodeChild
  renderChildren?: (item: T, children: CustomTreeOption[]) => CustomTreeOption[]
  isDisabled?: (item: T) => boolean
  isLeaf?: ((item: T) => boolean) | boolean
  parent?: CustomTreeOption
  extraProps?: ((item?: T) => Recordable) | Recordable
}): CustomTreeOption[] {
  const {
    list,
    keyField = 'id',
    parentKeyField = 'parentId',
    isDisabled = () => false,
    renderKey = item => item['id'],
    renderLabel = item => item['label'],
    renderChildren,
    isLeaf,
    parent,
    extraProps,
  } = params
  if (!list.length) return []
  const roots = findRoots({ list, parentKeyField })
  function item2Option(item: T, _parent?: CustomTreeOption): CustomTreeOption {
    const children = list.filter(el => el[`${parentKeyField}`] === item[`${keyField}`])
    const option = assign(
      {},
      {
        key: renderKey(item),
        label: renderLabel(item),
        disabled: isDisabled(item),
        isLeaf: isLeaf ?? (typeof isLeaf === 'function' ? (isLeaf as Fn)(item) : isLeaf),
        parent: toRaw(_parent),
      },
      extraProps ? (typeof extraProps === 'function' ? (extraProps as Fn)(item) : extraProps) : {}
    ) as CustomTreeOption
    if (renderChildren) option.children = renderChildren(item, list2Options(children, option))
    else if (children.length) option.children = list2Options(children, option)
    return option
  }
  function list2Options(list: T[], _parent?: CustomTreeOption): CustomTreeOption[] {
    return list.map(el => item2Option(el, _parent))
  }
  return list2Options(roots, parent)
}

export function createTree<T>(params: {
  list: T[]
  keyField?: string
  parentKeyField?: string
}): T[] {
  const { list, keyField = 'id', parentKeyField = 'parentId' } = params
  if (!list.length) return []
  const roots = findRoots({ list, parentKeyField })
  forEach(roots, root => {
    setChildren(root)
  })
  function setChildren(item: T) {
    const children = list.filter(el => el[`${parentKeyField}`] === item[`${keyField}`])
    if (!isEmpty(children)) {
      item['children'] = children
      forEach(children, child => {
        setChildren(child)
      })
    }
  }
  return roots
}

/**
 * 过滤根节点
 * @param params
 * @returns
 */
export function findRoots<T>(params: { list: T[]; parentKeyField: string }): T[] {
  const { list, parentKeyField } = params
  return list.filter(item => {
    const parentId = item[`${parentKeyField}`]
    return !parentId || parentId === '0'
  })
}

/**
 * 查找第一个根节点
 * @param list
 * @returns
 */
export function findFirstRoot<T>(list: T[], parentKeyField = 'parentId') {
  return findRoots({ list, parentKeyField })[0]
}

/**
 * 获取所有子节点
 * @param parent
 * @param childrenField
 * @returns
 */
export function getAllChildren<T>(parent: T, childrenField = 'children'): T[] {
  const result: T[] = []
  collect(parent)
  return result
  function collect(item: T) {
    const children: T[] = item[`${childrenField}`]
    if (!children || !isArray(children) || !children.length) {
      return
    }
    result.concat(cloneDeep(children))
    children.forEach(child => collect(child))
  }
}

/**
 *
 * @param parent
 * @param list
 * @param keyField
 * @param parentKeyField
 * @returns
 */
export function filterAllChildren<T>(
  parent: T,
  list: T[],
  keyField = 'id',
  parentKeyField = 'parentId'
): T[] {
  const result: T[] = []
  collect(parent)
  return result
  function collect(item: T) {
    const id = !item[`${keyField}`]
    if (id) {
      return
    }
    const children = list.filter(el => el[`${parentKeyField}`] === item[`${keyField}`])
    if (children.length) {
      result.push(...cloneDeep(children))
      children.forEach(child => {
        collect(child)
      })
    }
  }
}

/**
 * 平铺树形数据
 * @param tree
 * @param childrenField
 * @returns
 */
export function flatten<T>(tree: T[], childrenField = 'children'): T[] {
  const result: T[] = []
  collect(tree)
  return result
  function collect(items: T[]) {
    items.forEach((item: T) => {
      result.push(item)
      const children: T[] = item[`${childrenField}`]
      if (!children || !isArray(children) || !children.length) {
        return
      }
      collect(children)
    })
  }
}

/**
 * 从已知范围内获取所有祖先
 * @param params
 * @returns
 */
export function filterAncestors<T>(params: {
  target: T
  list?: T[]
  isTree?: boolean
  keyField?: string
  parentKeyField?: string
  parentField?: string
  includeSelf?: boolean
}): T[] {
  const {
    target,
    list,
    isTree = false,
    keyField = 'id',
    parentKeyField = 'parentId',
    parentField = 'parent',
    includeSelf = true,
  } = params
  const result: T[] = includeSelf ? [target] : []
  if (list) {
    const items = isTree ? flatten(list) : list
    let parent: T | undefined = target
    while (parent && parent[`${parentKeyField}`]) {
      parent = items.find(item => item[`${keyField}`] === (parent as T)[`${parentKeyField}`])
      parent && result.push(cloneDeep(parent))
    }
  } else {
    let parent: T | undefined = target
    while (parent && parent[`${parentField}`]) {
      parent = parent[`${parentField}`]
      parent && result.push(cloneDeep(parent))
    }
  }
  return result
}

/**
 *
 * @param keys 查找节点
 * @param options
 */
export function findNodes(keys: Key[], options: CustomTreeOption[]): CustomTreeOption[] {
  return flatten(options).filter(({ key }) => key && keys.includes(key))
}

/**
 * 根据树过滤掉部分勾选项节点
 * @param keys 被局部选中或者选中的节点
 * @param tree 数据树
 */
export function filterCheckedKeys(keys: Key[], tree: CustomTreeOption[]) {
  const checkedKeys: Key[] = []
  const isCheckedKey = (option: CustomTreeOption) => {
    const { key, children } = option
    if (!key) return false
    // 如果没有被选中或者局部选中 => 非选中点
    if (!keys.includes(key)) {
      return false
    }
    // 如果被选中或者局部选中
    // 如果没有子节点 => 选中点
    if (!children || children.length == 0) {
      !checkedKeys.includes(key) && checkedKeys.push(key)
      return true
    }
    // 如果有子节点 => 是否所有子节点都是选中点
    const filterRes = children.filter(child => !isCheckedKey(child))
    // 存在非选中点 => 该节点也是非选中点
    if (filterRes && filterRes.length > 0) {
      return false
    }
    // 全是选中点 => 该节点也是选中点
    !checkedKeys.includes(key) && checkedKeys.push(key)
    return true
  }
  tree &&
    tree.forEach(option => {
      isCheckedKey(option)
    })
  return checkedKeys
}
