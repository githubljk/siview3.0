import type { SysDictData, DictTreeData } from '/#/type/system'


// 回显数据字典
export function selectDictLabel(datas: any, value: any) {
  let actions: any = []
  Object.keys(datas).some(key => {
    if (datas[key].dictValue == '' + value) {
      actions.push(datas[key].dictLabel)
      return true
    }
  })
  return actions.join('')
}

// export function dictTypes2TreeDatas(types: SysDictType[]): DictTreeData[] {
//   return types.map(type => {
//     return {
//       sign: `type-${type.id}`,
//       label: type.dictName,
//       value: '-',
//       type: 'type',
//       dictType: type.dictType,
//       isDefault: '-',
//       status: type.status,
//       sort: '-',
//       children: dictDatas2TreeDatas(type.datas || []),
//     }
//   })
// }

export function dictDatas2TreeDatas(datas: SysDictData[]): DictTreeData[] {
  return datas.map(data => {
    return {
      sign: `data-${data.dictCode}`,
      label: data.dictLabel || '',
      value: data.dictValue || '',
      type: 'data',
      dictType: data.dictType,
      isDefault: data.isDefault,
      status: data.status,
      sort: data.dictSort,
    }
  })
}
