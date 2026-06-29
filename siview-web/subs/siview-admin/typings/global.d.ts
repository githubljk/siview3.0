import type { ComponentRenderProxy, VNode, VNodeChild, PropType as VuePropType } from 'vue'
import type { DialogApiInjection } from 'naive-ui/lib/dialog/src/DialogProvider'
import type { MessageApiInjection } from 'naive-ui/lib/message/src/MessageProvider'
import type { LoadingBarApiInjection } from 'naive-ui/lib/message/src/LoadingBarProvider'
import type { store } from '@/store'
import type { AppRouteRecordRaw as CustomRouteRecordRaw } from './type/system'
import type { GlobalRouter } from '@/router'
import { EventCenterForMicroApp } from '@micro-zoe/micro-app'

declare interface GlobalLoadingApi {
  start: (message?: string) => void
  stop: () => void
}

declare global {
  interface Window {
    $message: MessageApiInjection
    $dialog: DialogApiInjection
    $loading: GlobalLoadingApi
    $loadingBar: LoadingBarApiInjection
    $store: store
    $utils: {
      [x: string]: Function
    }
    $button: Recordable
    $router: GlobalRouter
    // 基座应用专用 router，确保子应用不会覆盖基座的 router
    $baseRouter: GlobalRouter
    // 子应用专用 router，qiankun 环境下子应用使用此变量
    $subAppRouter: GlobalRouter
    [app: string]: EventCenterForMicroApp
    qiankunStarted: boolean
    __MICRO_APP_BASE_APPLICATION__: string
    // qiankun 环境变量
    __POWERED_BY_QIANKUN__: boolean
    __INJECTED_PUBLIC_PATH_BY_QIANKUN__: string
    // vite-plugin-qiankun 的生命周期存储对象
    // 注意拼写是 moudle（不是 module），这是 vite-plugin-qiankun 的拼写
    moudleQiankunAppLifeCycles: {
      [appName: string]: {
        bootstrap: () => Promise<void>
        mount: (props: any) => Promise<void>
        unmount: (props: any) => Promise<void>
        update: (props: any) => Promise<void>
      }
    }
    // vite-plugin-qiankun 的 proxy 对象
    proxy: {
      __INJECTED_PUBLIC_PATH_BY_QIANKUN__: string
      vitebootstrap: (resolve: () => void) => void
      vitemount: (resolve: (props: any) => void) => void
      viteunmount: (resolve: (props: any) => void) => void
      viteupdate: (resolve: (props: any) => void) => void
    }
  }

  const __APP_INFO__: {
    pkg: {
      name: string
      version: string
      dependencies: Recordable<string>
      devDependencies: Recordable<string>
    }
    lastBuildTime: string
  }

  // vue
  declare type PropType<T> = VuePropType<T>
  declare type VueNode = VNodeChild | JSX.Element

  export type Writable<T> = {
    -readonly [P in keyof T]: T[P]
  }

  declare type Undefinable<T> = T | undefined
  declare type Nullable<T> = T | null | undefined
  declare type NonNullable<T> = T extends null | undefined ? never : T
  declare type Recordable<T = any> = Record<string, T>
  declare type ReadonlyRecordable<T = any> = {
    readonly [key: string]: T
  }
  declare type Indexable<T = any> = {
    [key: string]: T
  }
  declare type DeepPartial<T> = {
    [P in keyof T]?: DeepPartial<T[P]>
  }
  declare type Optional<T, K extends keyof T = never> = Omit<T, K> & Partial<Pick<T, K>>
  declare type OptionalPick<T, K extends keyof T = never, P extends keyof T = never> = Pick<T, K> &
    Partial<Pick<T, P>>
  declare type TimeoutHandle = ReturnType<typeof setTimeout>
  declare type IntervalHandle = ReturnType<typeof setInterval>
  declare type Extensible<T> = T & Recordable

  // custom
  declare type AppRouteRecordRaw = CustomRouteRecordRaw

  declare interface ChangeEvent extends Event {
    target: HTMLInputElement
  }

  declare interface WheelEvent {
    path?: EventTarget[]
  }

  interface ImportMetaEnv extends ViteEnv {
    __: unknown
  }

  declare function parseInt(s: string | number, radix?: number): number

  declare function parseFloat(string: string | number): number

  namespace JSX {
    // tslint:disable no-empty-interface
    type Element = VNode
    // tslint:disable no-empty-interface
    type ElementClass = ComponentRenderProxy

    interface ElementAttributesProperty {
      $props: any
    }

    interface IntrinsicElements {
      [elem: string]: any
    }

    interface IntrinsicAttributes {
      [elem: string]: any
    }
  }
}
