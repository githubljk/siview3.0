<template>
  <div class="app-service-container">
    <!-- 页面头部 -->
    <NCard class="header-card">
      <NSpace align="center" justify="space-between">
        <NSpace align="center" :size="16">
          <NButton quaternary @click="handleBack">
            <template #icon>
              <NIcon><ArrowLeftOutlined /></NIcon>
            </template>
            返回
          </NButton>
          <NDivider vertical />
          <NText strong style="font-size: 16px">
            {{ appInfo.appName }} - 绑定微服务
          </NText>
          <NTag v-if="appInfo.appKey" type="info" size="small">
            {{ appInfo.appKey }}
          </NTag>
        </NSpace>
        <NSpace :size="16">
          <NButton type="primary" :loading="saveLoading" @click="handleSave">
            保存
          </NButton>
        </NSpace>
      </NSpace>
    </NCard>

    <!-- 搜索区域 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchKeyword"
          placeholder="搜索服务名称或编码..."
          clearable
          style="width: 300px"
          @input="handleSearch"
        />
        <NCheckbox
          :checked="checkAll"
          :indeterminate="indeterminate"
          @update:checked="handleCheckAll"
        >
          全选/取消全选
        </NCheckbox>
        <NDivider vertical />
        <NText depth="3">
          已选择 {{ selectedServiceCodes.length }} / {{ filteredServices.length }} 个微服务
        </NText>
      </NSpace>
    </NCard>

    <!-- 微服务卡片列表 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <div class="service-grid">
          <NGrid :cols="4" :x-gap="16" :y-gap="16" responsive="screen">
            <NGridItem v-for="service in filteredServices" :key="service.serviceCode">
              <div
                class="service-card"
                :class="{ 'service-card-selected': selectedServiceCodes.includes(service.serviceCode) }"
                @click="toggleServiceSelection(service.serviceCode)"
              >
                <div class="service-card-header">
                  <NCheckbox
                    :checked="selectedServiceCodes.includes(service.serviceCode)"
                    @update:checked="toggleServiceSelection(service.serviceCode)"
                  />
                  <NIcon size="18" class="service-icon">
                    <CloudServerOutlined />
                  </NIcon>
                  <NText strong class="service-name">{{ service.serviceName }}</NText>
                </div>
                <div class="service-card-body">
                  <NText depth="3" class="service-code">{{ service.serviceCode }}</NText>
                  <NText v-if="service.remark" depth="3" class="service-desc">
                    {{ service.remark }}
                  </NText>
                </div>
                <div class="service-card-footer">
                  <NSpace :size="8">
                    <NTag v-if="service.status === 0" size="small" type="success">
                      正常
                    </NTag>
                    <NTag v-if="service.status === 1" size="small" type="error">
                      禁用
                    </NTag>
                  </NSpace>
                </div>
              </div>
            </NGridItem>
          </NGrid>

          <NEmpty v-if="filteredServices.length === 0 && !loading" description="暂无微服务数据" />
        </div>
      </NSpin>
    </NCard>
  </div>
</template>

<script setup lang="ts">
import {
  NCard,
  NButton,
  NSpace,
  NInput,
  NCheckbox,
  NText,
  NTag,
  NGrid,
  NGridItem,
  NSpin,
  NEmpty,
  NDivider,
  NIcon,
} from 'naive-ui'
import { ArrowLeftOutlined, CloudServerOutlined } from '@vicons/antd'
import { computed, ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getAppDetail, setAppServices } from '@/api/system/app'
import { getServiceList } from '@/api/system/service'
import { buildBaseAppPath } from '@/utils/router-helper'
import type { AppVO } from '/#/type/system/app'
import type { Service } from '/#/type/system/service'
import { debounce } from 'lodash-es'

const router = useRouter()
const route = useRoute()

const appKey = computed(() => route.query.appKey as string)

const appInfo = reactive<Partial<AppVO>>({
  appName: '',
  appKey: '',
})

const loading = ref(false)
const saveLoading = ref(false)
const allServices = ref<Service[]>([])
const selectedServiceCodes = ref<string[]>([])
const searchKeyword = ref('')

const filteredServices = computed(() => {
  if (!searchKeyword.value) return allServices.value
  const keyword = searchKeyword.value.toLowerCase()
  return allServices.value.filter(
    service =>
      service.serviceName?.toLowerCase().includes(keyword) ||
      service.serviceCode?.toLowerCase().includes(keyword) ||
      service.remark?.toLowerCase().includes(keyword)
  )
})

const checkAll = computed(() => {
  return filteredServices.value.length > 0 && selectedServiceCodes.value.length === filteredServices.value.length
})

const indeterminate = computed(() => {
  return selectedServiceCodes.value.length > 0 && selectedServiceCodes.value.length < filteredServices.value.length
})

async function loadData() {
  if (!appKey.value) {
    window.$message?.warning('缺少应用标识参数')
    handleBack()
    return
  }

  loading.value = true
  try {
    // 加载微服务全部列表
    const { data: services } = await getServiceList()
    allServices.value = (services || []).sort((a, b) =>
      (a.serviceName || '').localeCompare(b.serviceName || '')
    )

    // 获取当前应用详情，从 serviceCodes 字段获取已绑定的微服务
    const { data: app } = await getAppDetail(appKey.value)
    if (app) {
      appInfo.appName = app.appName
      appInfo.appKey = app.appKey
      selectedServiceCodes.value = app.serviceCodes || []
    }
  } catch (error) {
    console.error('加载数据失败:', error)
    window.$message?.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = debounce(() => {
  // 本地筛选，无需重新请求
}, 300)

function handleCheckAll(checked: boolean) {
  if (checked) {
    selectedServiceCodes.value = filteredServices.value.map(service => service.serviceCode)
  } else {
    selectedServiceCodes.value = []
  }
}

function toggleServiceSelection(serviceCode: string) {
  const index = selectedServiceCodes.value.indexOf(serviceCode)
  if (index > -1) {
    selectedServiceCodes.value.splice(index, 1)
  } else {
    selectedServiceCodes.value.push(serviceCode)
  }
}

async function handleSave() {
  if (!appKey.value) {
    window.$message?.warning('缺少应用标识参数')
    return
  }

  saveLoading.value = true
  try {
    await setAppServices(appKey.value, selectedServiceCodes.value)
    window.$message?.success('保存成功')
    handleBack()
  } catch (error) {
    console.error('保存失败:', error)
    window.$message?.error('保存失败')
  } finally {
    saveLoading.value = false
  }
}

function handleBack() {
  router.push(buildBaseAppPath('/app/app'))
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.app-service-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.header-card,
.toolbar-card,
.table-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.service-grid {
  padding: 16px;
}

.service-card {
  padding: 16px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: var(--sv-card-bg);
}

.service-card:hover {
  border-color: var(--primary-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.service-card-selected {
  border-color: var(--primary-color);
  background: rgba(var(--primary-color-rgb), 0.1);
}

.service-card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.service-icon {
  color: var(--primary-color);
}

.service-name {
  font-size: 14px;
}

.service-card-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.service-code {
  font-size: 12px;
}

.service-desc {
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.service-card-footer {
  margin-top: 12px;
}
</style>