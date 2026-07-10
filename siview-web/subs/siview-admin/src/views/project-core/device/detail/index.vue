<template>
  <div class="detail-container">
    <!-- 顶部设备信息横栏 -->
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
          <span class="device-name">{{ device?.name || '加载中...' }}</span>
          <NTag v-if="device?.sign" size="small" :bordered="false">{{ device.sign }}</NTag>
          <NTag
            v-if="device?.deviceType !== undefined"
            :type="DEVICE_TYPE_TAG_TYPE[device.deviceType] ?? 'default'"
            size="small"
            :bordered="false"
          >
            {{ DEVICE_TYPE_LABEL[device.deviceType] ?? '-' }}
          </NTag>
          <NTag v-if="productName" size="small" type="info" :bordered="false">
            {{ productName }}
          </NTag>
          <NTag
            v-if="device?.status !== undefined"
            :type="STATUS_TAG_TYPE[device.status] ?? 'default'"
            size="small"
            :bordered="false"
          >
            {{ STATUS_LABEL[device.status] ?? '未知' }}
          </NTag>
        </NSpace>
      </div>
      <div v-if="device?.description" class="info-desc">{{ device.description }}</div>
    </NCard>

    <!-- Tab 区域：设备属性 / 设备指令 / 设备事件 -->
    <NCard class="tabs-card">
      <NTabs type="line" animated>
        <NTabPane name="attribute" tab="设备属性">
          <AttributeTab :device-id="deviceId" :key="`attr-${deviceId}`" />
        </NTabPane>
        <NTabPane name="command" tab="设备指令">
          <CommandTab :device-id="deviceId" :key="`cmd-${deviceId}`" />
        </NTabPane>
        <NTabPane name="event" tab="设备事件">
          <EventTab :device-id="deviceId" :key="`evt-${deviceId}`" />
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
import { getDeviceDetail } from '@/api/project-core/device'
import { listProduct } from '@/api/project-core/product'
import type { DeviceVO, ProductVO } from '/#/type/project'
import { STATUS_LABEL, STATUS_TAG_TYPE, DEVICE_TYPE_LABEL, DEVICE_TYPE_TAG_TYPE } from '@/enums'

const router = useRouter()
const route = useRoute()
/** 路由参数：设备 ID（响应式，query 变化时自动重新加载） */
const deviceId = computed(() => Number(route.query.deviceId))

const device = ref<DeviceVO>()
const productName = ref('')

/** 加载设备详情 */
async function loadDevice() {
  const id = deviceId.value
  if (!id) return
  // 切换设备时先清空旧数据，避免展示上一台设备信息
  device.value = undefined
  productName.value = ''
  try {
    const { data } = await getDeviceDetail(id)
    device.value = data
    // 优先使用嵌套返回的产品名，否则按 productId 单独查询
    if (data?.product?.name) {
      productName.value = data.product.name
    } else if (data?.productId) {
      loadProductName(data.productId)
    }
  } catch (error) {
    console.error('加载设备详情失败:', error)
    window.$message?.error('加载设备详情失败')
  }
}

/** 单独加载产品名（后端未嵌套返回时） */
async function loadProductName(productId: number) {
  try {
    const { data } = await listProduct()
    const found = (data || []).find((p: ProductVO) => p.id === productId)
    productName.value = found?.name || ''
  } catch (error) {
    console.error('加载产品名失败:', error)
  }
}

function goBack() {
  router.back()
}

// 监听路由 query 中 deviceId 变化，进入页面或切换设备时重新请求详情
watch(deviceId, () => loadDevice(), { immediate: true })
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

.device-name {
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
