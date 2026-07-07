/**
 * 产品管理 API
 * 含产品属性、指令、事件子资源
 */
import type {
  ProductVO,
  ProductAttributeVO,
  ProductCommandVO,
  ProductEventVO,
} from '/#/type/project'
import { http } from '@/utils/http/axios'

const PREFIX = '/siview/core/product'

/** 产品列表 */
export function listProduct(data: Partial<ProductVO> = {}) {
  return http.request<ProductVO[]>({
    url: `${PREFIX}/list`,
    method: 'POST',
    data,
  })
}

/** 产品详情 */
export function getProductDetail(id: number) {
  return http.request<ProductVO>({
    url: `${PREFIX}/detail/${id}`,
    method: 'GET',
  })
}

/** 新增产品 */
export function createProduct(data: ProductVO) {
  return http.request<number>({
    url: `${PREFIX}/insert`,
    method: 'POST',
    data,
  })
}

/** 修改产品 */
export function updateProduct(data: ProductVO) {
  return http.request<void>({
    url: `${PREFIX}/update`,
    method: 'POST',
    data,
  })
}

/** 删除产品 */
export function deleteProduct(id: number) {
  return http.request<void>({
    url: `${PREFIX}/delete/${id}`,
    method: 'POST',
  })
}

// ===== 产品属性 =====

/** 产品属性列表 */
export function listProductAttribute(productId: number) {
  return http.request<ProductAttributeVO[]>({
    url: `${PREFIX}/${productId}/attribute/list`,
    method: 'GET',
  })
}

/** 产品属性详情 */
export function getProductAttributeDetail(productId: number, attrKey: string) {
  return http.request<ProductAttributeVO>({
    url: `${PREFIX}/${productId}/attribute/detail/${attrKey}`,
    method: 'GET',
  })
}

/** 新增产品属性 */
export function createProductAttribute(productId: number, data: ProductAttributeVO) {
  return http.request<ProductAttributeVO>({
    url: `${PREFIX}/${productId}/attribute/insert`,
    method: 'POST',
    data,
  })
}

/** 修改产品属性 */
export function updateProductAttribute(productId: number, data: ProductAttributeVO) {
  return http.request<void>({
    url: `${PREFIX}/${productId}/attribute/update`,
    method: 'POST',
    data,
  })
}

/** 删除产品属性 */
export function deleteProductAttribute(productId: number, attrKey: string) {
  return http.request<void>({
    url: `${PREFIX}/${productId}/attribute/delete/${attrKey}`,
    method: 'POST',
  })
}

/** 批量删除产品属性 */
export function batchDeleteProductAttribute(productId: number, attrKeys: string[]) {
  return http.request<void>({
    url: `${PREFIX}/${productId}/attribute/delete`,
    method: 'POST',
    data: attrKeys,
  })
}

// ===== 产品指令 =====

/** 产品指令列表 */
export function listProductCommand(productId: number) {
  return http.request<ProductCommandVO[]>({
    url: `${PREFIX}/${productId}/command/list`,
    method: 'GET',
  })
}

/** 新增产品指令 */
export function createProductCommand(productId: number, data: ProductCommandVO) {
  return http.request<ProductCommandVO>({
    url: `${PREFIX}/${productId}/command/insert`,
    method: 'POST',
    data,
  })
}

/** 修改产品指令 */
export function updateProductCommand(productId: number, data: ProductCommandVO) {
  return http.request<void>({
    url: `${PREFIX}/${productId}/command/update`,
    method: 'POST',
    data,
  })
}

/** 删除产品指令 */
export function deleteProductCommand(productId: number, cmdKey: string) {
  return http.request<void>({
    url: `${PREFIX}/${productId}/command/delete/${cmdKey}`,
    method: 'POST',
  })
}

/** 批量删除产品指令 */
export function batchDeleteProductCommand(productId: number, cmdKeys: string[]) {
  return http.request<void>({
    url: `${PREFIX}/${productId}/command/delete`,
    method: 'POST',
    data: cmdKeys,
  })
}

// ===== 产品事件 =====

/** 产品事件列表 */
export function listProductEvent(productId: number) {
  return http.request<ProductEventVO[]>({
    url: `${PREFIX}/${productId}/event/list`,
    method: 'GET',
  })
}

/** 新增产品事件 */
export function createProductEvent(productId: number, data: ProductEventVO) {
  return http.request<ProductEventVO>({
    url: `${PREFIX}/${productId}/event/insert`,
    method: 'POST',
    data,
  })
}

/** 修改产品事件 */
export function updateProductEvent(productId: number, data: ProductEventVO) {
  return http.request<void>({
    url: `${PREFIX}/${productId}/event/update`,
    method: 'POST',
    data,
  })
}

/** 删除产品事件 */
export function deleteProductEvent(productId: number, eventKey: string) {
  return http.request<void>({
    url: `${PREFIX}/${productId}/event/delete/${eventKey}`,
    method: 'POST',
  })
}

/** 批量删除产品事件 */
export function batchDeleteProductEvent(productId: number, eventKeys: string[]) {
  return http.request<void>({
    url: `${PREFIX}/${productId}/event/delete`,
    method: 'POST',
    data: eventKeys,
  })
}
