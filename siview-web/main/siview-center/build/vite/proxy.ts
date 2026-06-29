/**
 * Used to parse the .env.development proxy configuration
 */
import type { ProxyOptions } from 'vite'

type ProxyItem = [string, string]

type ProxyList = ProxyItem[]

type ProxyTargetList = Record<string, ProxyOptions & { rewrite: (path: string) => string }>

const httpsRE = /^https:\/\//

/**
 * Generate proxy
 * @param list
 */
export function createProxy(list: ProxyList = []) {
  const ret: ProxyTargetList = {}
  for (const [prefix, target] of list) {
    const isHttps = httpsRE.test(target)

    // https://github.com/http-party/node-http-proxy#options
    ret[prefix] = {
      target: target,
      changeOrigin: true,
      ws: true,
      rewrite: path => path.replace(new RegExp(`^${prefix}`), ''),
      // https is require secure=false
      ...(isHttps ? { secure: false } : {}),
    }
  }
  ret['/sirisk/websocket/livedata'] = {
    target: 'ws://139.224.137.31:7090/',
    changeOrigin: true,
    ws: true,
    rewrite: path => {
      return path.replace(new RegExp(`/sirisk/websocket/livedata`), '')
    },
  }
  ret['/sirisk/websocket/api'] = {
    target: 'ws://139.224.137.31:7092/',
    changeOrigin: true,
    ws: true,
    rewrite: path => {
      return path.replace(new RegExp(`/sirisk/websocket/api`), '')
    },
  }
  ret['/sium/websocket/common/'] = {
    target: 'ws://139.224.137.31:13300/',
    changeOrigin: true,
    ws: true,
    rewrite: path => {
      return path.replace(new RegExp(`/sium/websocket/datasource`), '')
    },
  }
  return ret
}
