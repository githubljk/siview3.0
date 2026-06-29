import { QueryTypeEnum } from '@/enums'
import { useGlobSetting } from '@/hooks'
import { removeDuplicate } from './common'
import { removeMultipleSlash } from './string'
import { join } from 'lodash-es'

/**
 * 将对象添加当作参数拼接到URL上面
 * @param baseUrl 需要拼接的url
 * @param obj 参数对象
 * @returns {string} 拼接后的对象
 * 例子:
 *  let obj = {a: '3', b: '4'}
 *  setObjToUrlParams('www.baidu.com', obj)
 *  ==>www.baidu.com?a=3&b=4
 */
export function setObjToUrlParams(baseUrl: string, obj: object): string {
  let parameters = ''
  let url = ''
  for (const key in obj) {
    parameters += key + '=' + encodeURIComponent(obj[key]) + '&'
  }
  parameters = parameters.replace(/&$/, '')
  if (/\?$/.test(baseUrl)) {
    url = baseUrl + parameters
  } else {
    url = baseUrl.replace(/\/?$/, '?') + parameters
  }
  return url
}

export function createPagingQueryUrl(baseUrl: string, pageParams: PageHelperPageParams) {
  const {
    isFuzzy = undefined,
    pageNum,
    pageSize,
    orderByColumn = undefined,
    isAsc = undefined,
  } = pageParams
  let url = baseUrl
  if (isFuzzy === undefined) {
    if (url.endsWith('/')) url = url.substring(0, url.length - 1)
  } else {
    if (!url.endsWith('/')) url += '/'
    url += isFuzzy ? QueryTypeEnum.FUZZY : QueryTypeEnum.PRECISE
  }
  const query: string[] = []
  if (pageNum && pageSize) query.push(`pageNum=${pageNum}`, `pageSize=${pageSize}`)
  if (orderByColumn && isAsc !== undefined)
    query.push(`orderByColumn=${orderByColumn}`, `isAsc=${isAsc}`)
  const queryStr = join(query, '&')
  return queryStr ? `${url}?${queryStr}` : url
}

export function getImageUrl(prefix: string, dir: string) {
  const global = useGlobSetting()
  const imgUrl = global.imgUrl
  return removeMultipleSlash(`${imgUrl}/${prefix}/${dir}`)
}

export function splitUrl(url: string): string[] {
  const regex =
    /^([http|https]+:\/\/)(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?):(6553[0-5]|655[0-2]\d|65[0-4]\d{2}|6[0-4]\d{3}|[1-5]\d{4}|[1-9]\d{0,3})/
  const matches = url.match(regex)
  return matches
    ? [matches[1], `${matches[2]}.${matches[3]}.${matches[4]}.${matches[5]}`, matches[6]]
    : []
}

/**
 * axios实现url测试
 * @param urls
 * @param timeout
 * @returns
 */
// export async function race(urls: string[], timeout: number): Promise<string> {
//   return new Promise((resolve, reject) => {
//     const requestList = removeDuplicate(urls) as string[];
//     const cancelMap: { [url: string]: CancelTokenSource } = {};
//     setTimeout(() => {
//       Object.values(cancelMap).forEach(source => source.cancel());
//       reject('No Accessiable Url')
//     }, timeout)
//     requestList.forEach(async (item) => {
//       try {
//         const requestUrl = item.endsWith('/') ? item : `${item}/`
//         const source = axios.CancelToken.source();
//         cancelMap[`${requestUrl}`] = source;
//         const res = await axios.get(requestUrl, { cancelToken: source.token })
//         const url = res?.config.url
//         console.log('race result', url, urls);
//         if (url) {
//           resolve(url);
//           return;
//         }
//       } catch (error) {
//       }
//     })
//   })
// }

/**
 * fetch实现url测试
 * @param urls
 * @param timeout
 * @returns
 */
export async function race(
  urls: string[],
  timeout: number = 30000
): Promise<{
  url: string
  index: number
}> {
  return new Promise((resolve, reject) => {
    const requestList = removeDuplicate(urls) as string[]
    const result: {
      url: string
      index: number
    } = { url: '', index: 0 }
    setTimeout(() => {
      if (!result.url) reject('No Accessiable Url')
    }, timeout)
    requestList.forEach(async (item, index) => {
      const requestUrl = item.endsWith('/') ? item : `${item}/`
      fetch(requestUrl, {
        mode: 'no-cors',
      })
        .then(() => {
          if (!result.url) {
            result.url = requestUrl
            result.index = index
          }
          resolve(result)
          return
        })
        .catch(() => {
          console.warn(`${requestUrl} is unavailable`)
        })
    })
  })
}




// export function appendUrlQueryParams(url, params) {
//   // 如果 params 不是对象或为空，直接返回原 url
//   if (!params || typeof params !== 'object' || Array.isArray(params)) {
//     return url;
//   }

//   // 过滤掉 null 和 undefined 的值，并将键值对转换为编码后的字符串
//   const queryParts = [];
//   for (const key in params) {
//     if (params.hasOwnProperty(key)) {
//       const value = params[key];
//       // 可选：跳过 null、undefined 或空字符串（根据需求调整）
//       if (value === null || value === undefined) {
//         continue;
//       }
//       // 对键和值进行编码
//       const encodedKey = encodeURIComponent(key);
//       const encodedValue = encodeURIComponent(value);
//       queryParts.push(`${encodedKey}=${encodedValue}`);
//     }
//   }

//   // 如果没有有效的查询参数，直接返回原 url
//   if (queryParts.length === 0) {
//     return url;
//   }

//   const queryString = queryParts.join('&');

//   // 判断 url 是否已有查询参数
//   const separator = url.includes('?') ? '&' : '?';
//   return `${url}${separator}${queryString}`;
// }
