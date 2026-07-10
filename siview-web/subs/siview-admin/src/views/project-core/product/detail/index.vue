<template>
  <div class="detail-container">
    <!-- 顶部产品信息横栏 -->
    <NCard class="info-card">
      <div class="info-header">
        <NSpace align="center" :size="12">
          <NButton quaternary @click="goBack">
            <template #icon>
              <svg
                class="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </template>
            返回
          </NButton>
          <NDivider vertical />
          <span class="product-name">{{ product?.name || '加载中...' }}</span>
          <NTag v-if="product?.sign" size="small" :bordered="false">{{ product.sign }}</NTag>
          <NTag v-if="productTypeName" size="small" type="info" :bordered="false">
            {{ productTypeName }}
          </NTag>
          <NTag
            v-if="product?.status !== undefined"
            :type="STATUS_TAG_TYPE[product.status] ?? 'default'"
            size="small"
            :bordered="false"
          >
            {{ STATUS_LABEL[product.status] ?? '未知' }}
          </NTag>
        </NSpace>
      </div>
      <div v-if="product?.description" class="info-desc">{{ product.description }}</div>
    </NCard>

    <!-- Tab 区域 -->
    <NCard class="tabs-card">
      <NTabs type="line" animated>
        <NTabPane name="attribute" tab="产品属性">
          <AttributeTab :product-id="productId" :key="`attr-${productId}`" />
        </NTabPane>
        <NTabPane name="command" tab="产品指令">
          <CommandTab :product-id="productId" :key="`cmd-${productId}`" />
        </NTabPane>
        <NTabPane name="event" tab="产品事件">
          <EventTab :product-id="productId" :key="`evt-${productId}`" />
        </NTabPane>
      </NTabs>
    </NCard>
  </div>
</template>

<script setup lang="ts">
import { NCard, NButton, NSpace, NTag, NDivider, NTabs, NTabPane } from 'naive-ui'
import { useRouter, useRoute } from 'vue-router'
import AttributeTab from './AttributeTab.vue'
import CommandTab from './CommandTab.vue'
import EventTab from './EventTab.vue'
import { getProductDetail } from '@/api/project-core/product'
import { getProductTypeDetail } from '@/api/project-core/product-type'
import type { ProductVO } from '/#/type/project'
import { STATUS_LABEL, STATUS_TAG_TYPE } from '@/enums'

const router = useRouter()
const route = useRoute()

/** 路由参数：产品 ID（响应式，query 变化时自动重新加载） */
const productId = computed(() => Number(route.query.productId))

const product = ref<ProductVO>()
const productTypeName = ref('')

/** 加载产品详情 */
async function loadProduct() {
  const id = productId.value
  if (!id) return
  // 切换产品时先清空旧数据，避免展示上一个产品信息
  product.value = undefined
  productTypeName.value = ''
  try {
    const { data } = await getProductDetail(id)
    product.value = data
    // 优先使用嵌套返回的产品类型名，否则按 productTypeId 单独查询
    if (data?.productType?.name) {
      productTypeName.value = data.productType.name
    } else if (data?.productTypeId) {
      loadProductTypeName(data.productTypeId)
    }
  } catch (error) {
    console.error('加载产品详情失败:', error)
    window.$message?.error('加载产品详情失败')
  }
}

/** 单独加载产品类型名（后端未嵌套返回时） */
async function loadProductTypeName(typeId: number) {
  try {
    const { data } = await getProductTypeDetail(typeId)
    productTypeName.value = data?.name || ''
  } catch (error) {
    console.error('加载产品类型名失败:', error)
  }
}

function goBack() {
  router.back()
}

// 监听路由 query 中 productId 变化，进入页面或切换产品时重新请求详情
watch(productId, () => loadProduct(), { immediate: true })
</script>

<style scoped>
.detail-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.info-card,
.tabs-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
}

.info-header {
  display: flex;
  align-items: center;
}

.product-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.info-desc {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--card-border);
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.6;
}
</style>
