// @ts-ignore - SvPaginationInfo type not yet defined
import type { SvPaginationInfo } from '@/components/SiViewUI/SvTable'

export default {
  tableSetting: {
    fieldMappings: {
      default: {
        PAGE_KEY: 'pageNum',
        PAGE_COUNT_KEY: 'pages',
        PAGE_SIZE_KEY: 'pageSize',
        PAGE_DATA_KEY: 'list',
        TOTAL_KEY: 'total',
        ORDER_BY_COLUNM_KEY: 'orderByColumn',
        IS_ASC_KEY: 'isAsc',
      },
    },
    config: {
      //默认分页数量
      defaultPageSize: 10,
      //可切换每页数量集合
      defaultPageSizes: [10, 20, 30, 40, 50],
      showQuickJumper: true,
      showSizePicker: true,
    },
    mappings: {
      PageHelper: {
        page: 'pageNum',
        pageSize: 'pageSize',
        pageCount: 'pages',
        itemCount: 'total',
        data: 'list',
        descend: 'desc',
        ascend: 'asc',
        order: 'isAsc',
        columnKey: 'orderByColumn',
      },
    },
    paginationConverters: {
      PageHelper: ({ pageNum, pages, pageSize, total }: Recordable): SvPaginationInfo => ({
        page: pageNum,
        pageSize,
        pageCount: pages,
        itemCount: total,
      }),
    },
  },
  uploadSetting: {
    //考虑接口规范不同
    apiSetting: {
      // 集合字段名
      infoField: 'data',
      // 图片地址字段名
      imgField: 'photo',
    },
    //最大上传图片大小
    maxSize: 2,
    //图片上传类型
    fileType: ['image/png', 'image/jpg', 'image/jpeg', 'image/gif', 'image/svg+xml'],
  },
}
