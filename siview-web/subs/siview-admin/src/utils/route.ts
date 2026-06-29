import type { Menu, MenuTree } from '/#/type/system/menu'
// import type { TagView } from '/#/type/common'
import type { MenuOption } from 'naive-ui'
import {
  removeMultipleSlash,
  removeStartSlash,
} from '@/utils/string'
import { VisibleEnum } from '@/enums'
import { isEmpty } from 'lodash-es'

let viewsModules: Record<string, () => Promise<Recordable>>

/************ router start ************/
export function generateRoutes(menuTree: MenuTree[]): AppRouteRecordRaw[] {
  return menus2Routes(menuTree)
}

/**
 * 动态导入组件
 * */
// const dynamicImportComponent = (
//   viewsModules: Record<string, () => Promise<Recordable>>,
//   component: string
// ) => {
//   if (!component) return null

//   // 处理 component 路径格式，如 "/system/user" 需要映射到 views/system/user/index.vue
//   let componentPath = component

//   // 去掉开头的斜杠
//   if (componentPath.startsWith('/')) {
//     componentPath = componentPath.slice(1)
//   }

//   // 检查是否是布局组件
//   const layoutFound = LayoutMap.get(componentPath)
//   if (layoutFound) {
//     return layoutFound
//   }

//   // 查找匹配的视图组件
//   const keys = Object.keys(viewsModules)

//   // 尝试多种匹配方式
//   const matchKeys = keys.filter(key => {
//     // 格式化组件路径用于比较
//     const formattedKey = formatComponent(key)
//     const formattedComponent = formatComponent(componentPath)

//     // 直接匹配
//     if (formattedKey === formattedComponent) return true

//     // 尝试匹配 index.vue (如 system/user 匹配 system/user/index)
//     if (formattedKey === `${formattedComponent}/index`) return true

//     // 尝试匹配组件名 (如 system/user 匹配 views/system/user/index)
//     const viewPrefix = '../views/'
//     const normalizedKey = key.replace(viewPrefix, '').replace(/\.(vue|tsx)$/, '')
//     if (normalizedKey === componentPath || normalizedKey === `${componentPath}/index`) return true

//     return false
//   })

//   if (matchKeys?.length > 1) {
//     console.warn(
//       `[组件匹配] 发现多个匹配项:\n` +
//       `  查找路径: ${component}\n` +
//       `  匹配结果: ${matchKeys.join(', ')}\n` +
//       `  使用第一个: ${matchKeys[0]}`
//     )
//   }

//   const matchKey = matchKeys[0]
//   if (matchKey) {
//     return viewsModules[matchKey]
//   }

//   console.warn(
//     `[组件查找失败]\n` +
//     `  查找路径: ${component}\n` +
//     `  可用组件列表: ${keys.length > 10 ? keys.slice(0, 10).join(', ') + '...(共' + keys.length + '个)' : keys.join(', ')}`
//   )
//   return null
// }
/************ router end ************/

/************ tree start ************/
// export function createMenuTreeByAll(allMenus: Menu[]): Menu[] {
//   const roots = filterRootMenus(allMenus)
//   const subs = filterSubMenus(allMenus)
//   return createMenuTreeByRoot(roots, subs)
// }

// export function createMenuTreeByRoot(roots: Menu[], allMenus: Menu[]): Menu[] {
//   return roots.map(root => {
//     return setChildren(root, allMenus)
//   })
// }

// function setChildren(parent: Menu, asides: Menu[]) {
//   let children = asides.filter(aside => parent.id == aside.parentId)
//   // debugger
//   children.map(child => {
//     child.parent = parent
//     setChildren(child, asides)
//   })
//   parent.children = children
//   return parent
// }

// export function createRouteTreeByMenuTree(menuTree: Menu[]): AppRouteRecordRaw[] {
//   return menus2Routes(menuTree)
// }

// export function createRouteTreeByFlatMenus(menus: Menu[]): AppRouteRecordRaw[] {
//   return menus2Routes(createMenuTreeByAll(menus))
// }
/************ tree end ************/

/************ filter start ************/
// export function filterAvailableMenus(menus: Menu[]) {
//   if (!menus || !menus.length) {
//     return []
//   }
//   return menus
//     .filter(menu => menu.status == StatusEnum.NORMAL)
//     .map(menu => {
//       menu.children = menu.children ? filterAvailableMenus(menu.children) : undefined
//       return menu
//     })
// }

// export function filterVisibleMenus(menus: Menu[]) {
//   return menus
//     .filter(menu => menu.visible == VisibleEnum.VISIBLE)
//     .map(menu => {
//       menu.children = menu.children ? filterVisibleMenus(menu.children) : undefined
//       return menu
//     })
// }

// export function filterRootMenus(menus: Menu[]): Menu[] {
//   return menus.filter(menu => !menu.parentId || menu.parentId === 0)
// }

// export function filterSubMenus(menus: Menu[]): Menu[] {
//   return menus.filter(menu => menu.parentId && menu.parentId !== 0)
// }

/************ filter end ************/

/************ data processor start ************/
export function menus2Routes(menus: MenuTree[]): AppRouteRecordRaw[] {
  if (isEmpty(menus)) return []

  // @ts-ignore
  viewsModules = viewsModules || import.meta.glob('../views/**/*.{vue,tsx}')

  // 路由生成包含所有菜单（包括隐藏的），hidden属性在menu2Route中已设置
  // 这样隐藏的菜单也可以通过路由访问，只是不显示在左侧菜单栏
  return menus.map(menu => menu2Route(menu))
}

export function menu2Route(menu: MenuTree): AppRouteRecordRaw {
  // @ts-ignore
  viewsModules = viewsModules || import.meta.glob('../views/**/*.{vue,tsx}')

  // 处理路径：所有动态路由作为 base-root 的子路由，path 必须是相对路径（不带 / 开头）
  // menu.fullPath 包含完整路径如 /siview-base/system/role
  // 路由的 path 应该是相对路径如 system/role

  let routePath = menu.path

  // 确保路径不以 / 开头（相对路径）
  if (routePath.startsWith('/')) {
    routePath = routePath.slice(1)
  }

  // 处理组件
  let routeComponent = null
  // let componentSearchPath = ''

  if (menu.menuType === 0) {
    // 目录类型：有子菜单的目录不需要组件
    // vue-router 会使用 redirect 或自动显示子路由
    routeComponent = null
  } else if (menu.menuType === 1) {
    // 菜单类型：需要加载实际组件
    // 从 fullPath 中提取相对路径用于组件查找（去掉基座路径前缀）
    // fullPath: /siview-base/system/role -> component path: system/role
    let componentLookupPath = menu.fullPath || menu.path
    // 如果 fullPath 包含基座路径前缀，去掉它
    const basePath = '/siview-base'
    if (componentLookupPath.startsWith(basePath)) {
      componentLookupPath = componentLookupPath.slice(basePath.length)
    }
    // 去掉开头的 /
    if (componentLookupPath.startsWith('/')) {
      componentLookupPath = componentLookupPath.slice(1)
    }

    // 如果 component 有值，直接使用
    if (menu.component) {
      // componentSearchPath = menu.component
      // routeComponent = dynamicImportComponent(viewsModules, menu.component)
      if (!routeComponent) {
        console.warn(
          `[路由警告] 菜单组件加载失败:\n` +
          `  菜单名称: ${menu.menuName}\n` +
          `  菜单ID: ${menu.id}\n` +
          `  查找路径: ${menu.component}\n` +
          `  fullPath: ${menu.fullPath}\n` +
          `  建议: 请检查后端返回的 component 字段是否正确，或确认 views 目录下存在对应组件`
        )
      }
    } else if (componentLookupPath) {
      // 如果 component 为空，尝试从 fullPath 推断
      // componentSearchPath = componentLookupPath
      // routeComponent = dynamicImportComponent(viewsModules, componentLookupPath)
      if (!routeComponent) {
        console.warn(
          `[路由警告] 菜单组件加载失败(尝试从 fullPath 推断):\n` +
          `  菜单名称: ${menu.menuName}\n` +
          `  菜单ID: ${menu.id}\n` +
          `  component: ${menu.component || '(空)'}\n` +
          `  fullPath: ${menu.fullPath}\n` +
          `  建议: 后端未返回 component 字段，请检查数据库该菜单的 component 配置，或确认 views/${componentLookupPath}/index.vue 文件存在`
        )
      }
    } else {
      // component 和 fullPath 都为空
      console.warn(
        `[路由警告] 菜单缺少组件信息:\n` +
        `  菜单名称: ${menu.menuName}\n` +
        `  菜单ID: ${menu.id}\n` +
        `  component: (空)\n` +
        `  fullPath: (空)\n` +
        `  建议: 该菜单(menuType=1)必须指定 component 字段，请在数据库中配置正确的组件路径`
      )
    }
  } else if (menu.menuType === 2) {
    // 按钮类型：不需要路由组件
    routeComponent = null
  }

  const route: AppRouteRecordRaw = {
    path: removeMultipleSlash(routePath),
    fullPath: menu.fullPath,
    redirect: undefined, // 先不设置 redirect，后面根据子路由处理
    name: menu.name || menu.menuName || `route_${menu.id}`,
    hidden: menu.visible === VisibleEnum.INVISIBLE,
    component: routeComponent,
    meta: {
      title: menu.label || menu.menuName,
      icon: menu.icon,
      keepAlive: menu.isCache === 0,
    },
  }

  // 是否有子菜单，并递归处理
  if (menu.children && menu.children.length > 0) {
    // 对于目录类型的菜单，设置第一个可见子菜单为默认重定向
    if (menu.menuType === 0) {
      const firstVisibleChild = menu.children.find(child => child.visible === VisibleEnum.VISIBLE)
      if (firstVisibleChild) {
        // redirect 使用子路由的相对路径（去掉完整的应用路径前缀 /siview-base/siview-admin）
        let redirectPath = firstVisibleChild.fullPath || firstVisibleChild.path
        // 去掉 /${baseAppKey}/${appKey} 前缀（如 /siview-base/siview-admin）
        const pathPrefixMatch = redirectPath.match(/^\/[^/]+\/[^/]+(\/.*)$/)
        if (pathPrefixMatch) {
          redirectPath = pathPrefixMatch[1]
        } else if (redirectPath.startsWith('/')) {
          redirectPath = redirectPath.slice(1)
        }
        // 去掉开头的 /
        if (redirectPath.startsWith('/')) {
          redirectPath = redirectPath.slice(1)
        }
        route.redirect = removeMultipleSlash(redirectPath)
      }
    }
    route.children = menus2Routes(menu.children)
  }

  return route
}

export function menus2Options(menus: Menu[]): MenuOption[] {
  if (!menus || menus.length === 0) {
    return []
  }
  // 只生成可见菜单用于左侧菜单栏，隐藏菜单不显示
  const hiddenMenus = menus.filter(menu => menu.visible !== VisibleEnum.VISIBLE)
  if (hiddenMenus.length > 0) {
    console.log('[menus2Options] 以下菜单因 visible !== 0(隐藏) 被过滤:', hiddenMenus.map(m => ({
      id: m.id,
      menuName: m.menuName,
      visible: m.visible,
      menuType: m.menuType,
    })))
  }
  // debugger
  const options = menus
    .filter(menu => menu.visible === VisibleEnum.VISIBLE)
    .map(menu => menu2Option(menu))
  return options
}

function menu2Option(menu: Menu): MenuOption {
  const { menuName, label, iconComp, children, fullPath, path } = menu
  const menuLabel = label || menuName || ''
  const menuKey = fullPath || path || menuName || ''

  // console.log('menu2Option', { menuName, menuLabel, menuKey, visible, childrenCount: children?.length })

  const option: MenuOption = {
    label: menuLabel,
    key: menuKey,
    icon: iconComp,
  }

  // 处理子菜单（递归过滤隐藏菜单）
  if (children && children.length > 0) {
    const visibleChildren = children.filter(child => child.visible === VisibleEnum.VISIBLE)
    if (visibleChildren.length > 0) {
      option.children = menus2Options(visibleChildren)
    }
  }

  return option
}

export function path2Name(path: string) {
  if (path === '/') {
    return 'root'
  }
  const index = path.lastIndexOf('/')
  if (index < 0) {
    return path
  }
  return path.substring(index + 1)
}

// export function formatPath(menu: MenuTree, concatParent?: boolean): string {
//   let path = menu.path
//   if (menu.parent) {
//     if (concatParent) {
//       concatParentPath(menu)
//     }
//     path = removeStartSlash(path)
//   }

//   return removeMultipleSlash(path)

//   function concatParentPath(menu: Menu) {
//     const parent = menu.parent
//     if (!parent) {
//       return
//     }
//     path = `${parent.path}/${path}`
//     concatParentPath(parent)
//   }
// }

export function formatComponent(component: string): string {
  // 处理 ../views/ 前缀
  component = component.replace('../views/', '')

  // 去掉开头的斜杠
  if (component.startsWith('/')) {
    component = removeStartSlash(component)
  }

  // 去掉文件扩展名
  const lastIndex = component.lastIndexOf('.')
  component = component.substring(0, lastIndex >= 0 ? lastIndex : component.length)

  return component
}

// export function createRedirectPath(menu: Menu): string {
//   let redirect = ''
//   if (!menu.children || menu.children.length === 0) {
//     return redirect
//   }
//   redirect = menu.fullPath || menu.path
//   concatSuffix(menu)
//   !menu.fullPath && concatPrefix(menu)
//   redirect = addStartSlash(redirect)
//   redirect = removeMultipleSlash(redirect)
//   redirect = removeEndSlash(redirect)
//   return redirect

//   function concatSuffix(menu: Menu) {
//     if (menu.children && menu.children.length > 0) {
//       const res = menu.children.find(child => child.visible === VisibleEnum.VISIBLE)
//       if (res) {
//         redirect = `${redirect}/${res.path}`
//         concatSuffix(res)
//       }
//     }
//   }

//   function concatPrefix(menu: Menu) {
//     if (menu.parent) {
//       const parent = menu.parent
//       redirect = `${parent.path}/${redirect}`
//       concatPrefix(parent)
//     }
//   }
// }

// export function routes2TagViews(routes: Array<AppRouteRecordRaw>): Array<TagView> {
//   if (!routes) {
//     return []
//   }
//   return routes.map(route => route2TagView(route))
// }

// export function route2TagView(route: AppRouteRecordRaw): TagView {
//   const { name, path, fullPath, meta } = route
//   return {
//     name,
//     path,
//     fullPath,
//     title: meta?.title ? (meta.title as string) : '',
//     affix: meta?.affix ? (meta.affix as boolean) : false,
//   }
// }
/************ data processor end ************/

/************ other start ************/
// export function routeEquals(route1: AppRouteRecordRaw, route2: AppRouteRecordRaw): boolean {
//   if (route1.name && route2.name && route1.name === route2.name) {
//     return true
//   }
//   if (route1.path && route2.path && route1.path === route2.path) {
//     return true
//   }
//   if (route1.fullPath && route2.fullPath && route1.fullPath === route2.fullPath) {
//     return true
//   }
//   return false
// }
/************ other end ************/