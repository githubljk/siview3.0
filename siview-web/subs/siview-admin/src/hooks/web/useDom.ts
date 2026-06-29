// import { debounce, toNumber } from 'lodash-es'
// import { useAppStoreWithOut } from '@/store'
// /**
//  * description: 获取页面属性
//  */

// export function useDom() {
//   const appStore = useAppStoreWithOut()

//   const getScreenHeight = computed(() => appStore.getScreenHeight)
//   const getScreenWidth = computed(() => appStore.getScreenWidth)

//   function resize() {
//     appStore.setScreenHeight(document.documentElement.clientHeight)
//     appStore.setScreenWidth(document.body.clientWidth)
//   }

//   function convertSize(value: string): number | undefined {
//     try {
//       if (value.endsWith('px')) {
//         return toNumber(value.substring(0, value.lastIndexOf('px')))
//       } else if (value.endsWith('vh')) {
//         return (
//           (toNumber(value.substring(0, value.lastIndexOf('vh'))) * unref(getScreenHeight)) / 100
//         )
//       } else if (value.endsWith('vw')) {
//         return (toNumber(value.substring(0, value.lastIndexOf('vw'))) * unref(getScreenWidth)) / 100
//       }
//       return
//     } catch (error) {
//       console.error('Invalid size param: ', value)
//       return
//     }
//   }

//   onMounted(() => {
//     window.addEventListener('resize', debounce(resize, 80))
//   })
//   onUnmounted(() => {
//     window.removeEventListener('resize', resize)
//   })

//   return { getScreenHeight, getScreenWidth, convertSize }
// }
