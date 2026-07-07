/**
 * 产品类型管理 API
 * 含产品类型属性子资源
 */
import type { ProductTypeVO, ProductTypeAttributeVO } from '/#/type/project'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/core/product/type'

/** 产品类型树（列表） */
export function listProductType(data: Partial<ProductTypeVO> = {}) {
  return http.request<ProductTypeVO[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/** 产品类型树（分页根级树） */
export function pageProductType(data: Partial<ProductTypeVO> = {}) {
  return http.request<PageHelperPageInfo<ProductTypeVO>>({
    url: `${PREFIX}/page`,
    method: 'POST',
    data,
  })
}

/** 产品类型详情 */
export function getProductTypeDetail(id: number) {
  return http.request<ProductTypeVO>({
    url: `${PREFIX}/detail/${id}`,
    method: 'GET',
  })
}

/** 新增产品类型 */
export function createProductType(data: ProductTypeVO) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/** 修改产品类型 */
export function updateProductType(data: ProductTypeVO) {
  return http.request<void>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/** 删除产品类型 */
export function deleteProductType(id: number) {
  return http.request<void>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

// ===== 产品类型属性 =====

/** 产品类型属性列表 */
export function listProductTypeAttribute(typeId: number) {
  return http.request<ProductTypeAttributeVO[]>({
    url: `${PREFIX}/${typeId}/attribute/list`,
    method: 'GET',
  })
}

/** 产品类型属性详情 */
export function getProductTypeAttributeDetail(typeId: number, attrKey: string) {
  return http.request<ProductTypeAttributeVO>({
    url: `${PREFIX}/${typeId}/attribute/detail/${attrKey}`,
    method: 'GET',
  })
}

/** 新增产品类型属性 */
export function createProductTypeAttribute(typeId: number, data: ProductTypeAttributeVO) {
  return http.request<ProductTypeAttributeVO>({
    url: `${PREFIX}/${typeId}/attribute/insert`,
    method: 'POST',
    data,
  })
}

/** 修改产品类型属性 */
export function updateProductTypeAttribute(typeId: number, data: ProductTypeAttributeVO) {
  return http.request<void>({
    url: `${PREFIX}/${typeId}/attribute/update`,
    method: 'POST',
    data,
  })
}

/** 删除产品类型属性 */
export function deleteProductTypeAttribute(typeId: number, attrKey: string) {
  return http.request<void>({
    url: `${PREFIX}/${typeId}/attribute/delete/${attrKey}`,
    method: 'POST',
  })
}

/** 批量删除产品类型属性 */
export function batchDeleteProductTypeAttribute(typeId: number, attrKeys: string[]) {
  return http.request<void>({
    url: `${PREFIX}/${typeId}/attribute/delete`,
    method: 'POST',
    data: attrKeys,
  })
}
