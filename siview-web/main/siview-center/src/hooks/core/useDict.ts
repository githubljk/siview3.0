import type { SysDictData } from '/#/type/system/dict-data'
import { useDictStoreWithOut } from '@/store'
import { DictTypeEnum } from '@/enums'
import { filter, isEmpty, isNull, reduce, toNumber } from 'lodash-es'
import { NTag, type TagProps } from 'naive-ui'
import { lighten } from '@/utils/common'

export function useDict(...dictTypes: DictTypeEnum[]) {
  const dictStore = useDictStoreWithOut()
  if (!isEmpty(dictTypes)) {
    const requestList = dictTypes.filter(type => !dictStore.getDicts.has(type))
    if (!isEmpty(requestList)) {
      dictStore.requestDicts(...requestList)
    }
  }

  function getDict(dictType: string): SysDictData[] {
    return dictStore.getDicts.get(dictType) || []
  }

  function getDicts(...dictTypes: string[]): { [dictType: string]: SysDictData[] } {
    return reduce(
      dictTypes,
      (acc, cur) => {
        acc[`${cur}`] = getDict(cur)
        return acc
      },
      {}
    )
  }

  async function requestIfNotExist(...dictTypes: DictTypeEnum[]) {
    const dicts = getDicts(...dictTypes)
    const requestList = filter(dictTypes, dictType => isEmpty(dicts[`${dictType}`]))
    if (isEmpty(requestList)) return
    dictStore.requestDicts(...requestList)
  }

  function createOptions(
    dictType: string,
    isNumber = false,
    disabled?: (dict: SysDictData) => boolean
  ) {
    return getDict(dictType).map(dict => ({
      label: dict.dictLabel,
      value: isNumber ? toNumber(dict.dictValue) : dict.dictValue,
      disabled: disabled ? disabled(dict) : false,
    }))
  }

  function formatLabel(
    dictType: DictTypeEnum,
    dictValue: string | number | undefined | Nullable<string | number>
  ): string {
    return dictValue !== null && dictValue !== undefined
      ? getDict(dictType).find(dict => dict.dictValue == dictValue)?.dictLabel ||
      dictValue.toString()
      : ''
  }

  function renderComponent(
    dictType: DictTypeEnum,
    dictValue: string | number | undefined | Nullable<string | number>
  ) {
    const dictData = getDict(dictType)?.find(item => item.dictValue == dictValue)
    if (isNull(dictValue) || !dictData) return dictValue
    const { componentName, componentType, color, dictLabel } = dictData
    if ('NTag' === componentName) {
      return h(
        NTag,
        {
          color: color
            ? {
              borderColor: color,
              textColor: color,
              color: lighten(color, 5),
            }
            : undefined,
          type: (componentType as TagProps['type']) || 'default',
          bordered: false,
        },
        {
          default: () => dictLabel,
        }
      )
    } else {
      return h(
        'span',
        {
          style: {
            color,
          },
        },
        { default: () => dictLabel }
      )
    }
  }

  return {
    getDict,
    getDicts,
    createOptions,
    formatLabel,
    renderComponent,
    requestIfNotExist,
  }
}
