<template>
  <div class="role-app-container">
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
            {{ roleInfo.roleName }} - 分配应用权限
          </NText>
          <NTag v-if="roleInfo.roleKey" type="info" size="small">
            {{ roleInfo.roleKey }}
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
          placeholder="搜索应用名称或标识..."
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
          已选择 {{ selectedAppKeys.length }} / {{ filteredApps.length }} 个应用
        </NText>
      </NSpace>
    </NCard>

    <!-- 应用列表 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <div class="app-grid">
          <NGrid :cols="4" :x-gap="16" :y-gap="16" responsive="screen">
            <NGridItem v-for="app in filteredApps" :key="app.appKey">
              <div
                class="app-card"
                :class="{ 'app-card-selected': selectedAppKeys.includes(app.appKey) }"
                @click="toggleAppSelection(app.appKey)"
              >
                <div class="app-card-header">
                  <NCheckbox
                    :checked="selectedAppKeys.includes(app.appKey)"
                    @update:checked="toggleAppSelection(app.appKey)"
                  />
                  <NText strong class="app-name">{{ app.appName }}</NText>
                </div>
                <div class="app-card-body">
                  <NText depth="3" class="app-key">{{ app.appKey }}</NText>
                  <NText v-if="app.description" depth="3" class="app-desc">
                    {{ app.description }}
                  </NText>
                </div>
                <div class="app-card-footer">
                  <NSpace :size="8">
                    <NTag v-if="app.framework" size="small" type="info">
                      {{ app.framework }}
                    </NTag>
                    <NTag v-if="app.language" size="small">
                      {{ app.language }}
                    </NTag>
                  </NSpace>
                </div>
              </div>
            </NGridItem>
          </NGrid>

          <NEmpty v-if="filteredApps.length === 0 && !loading" description="暂无应用数据" />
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
import { ArrowLeftOutlined } from '@vicons/antd'
import { computed, ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getAppList } from '@/api/system/app'
import { getRoleDetail } from '@/api/system/role'
import { getRoleAppKeys, assignRoleApps } from '@/api/system/role-app'
import { buildBaseAppPath } from '@/utils/router-helper'
import type { AppVO } from '/#/type/system/app'
import type { Role } from '/#/type/system/role'
import { debounce } from 'lodash-es'

const router = useRouter()
const route = useRoute()

const roleId = computed(() => Number(route.query.roleId))
const roleInfo = reactive<Partial<Role>>({
  roleName: '',
  roleKey: '',
})

const loading = ref(false)
const saveLoading = ref(false)
const appList = ref<AppVO[]>([])
const selectedAppKeys = ref<string[]>([])
const searchKeyword = ref('')

const filteredApps = computed(() => {
  if (!searchKeyword.value) return appList.value
  const keyword = searchKeyword.value.toLowerCase()
  return appList.value.filter(
    app =>
      app.appName?.toLowerCase().includes(keyword) ||
      app.appKey?.toLowerCase().includes(keyword) ||
      app.description?.toLowerCase().includes(keyword)
  )
})

const checkAll = computed(() => {
  return filteredApps.value.length > 0 && selectedAppKeys.value.length === filteredApps.value.length
})

const indeterminate = computed(() => {
  return selectedAppKeys.value.length > 0 && selectedAppKeys.value.length < filteredApps.value.length
})

async function loadData() {
  if (!roleId.value) {
    window.$message?.warning('缺少角色ID参数')
    handleBack()
    return
  }

  loading.value = true
  try {
    // 加载角色信息
    const { data: role } = await getRoleDetail(roleId.value)
    if (role) {
      roleInfo.roleName = role.roleName
      roleInfo.roleKey = role.roleKey
    }

    // 加载应用列表
    const { data: apps } = await getAppList()
    appList.value = apps || []

    // 加载角色已分配的应用
    const { data: assignedKeys } = await getRoleAppKeys(roleId.value)
    selectedAppKeys.value = assignedKeys || []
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
    selectedAppKeys.value = filteredApps.value.map(app => app.appKey)
  } else {
    selectedAppKeys.value = []
  }
}

function toggleAppSelection(appKey: string) {
  const index = selectedAppKeys.value.indexOf(appKey)
  if (index > -1) {
    selectedAppKeys.value.splice(index, 1)
  } else {
    selectedAppKeys.value.push(appKey)
  }
}

async function handleSave() {
  if (!roleId.value) return

  saveLoading.value = true
  try {
    await assignRoleApps({
      roleId: roleId.value,
      appKeys: selectedAppKeys.value,
    })
    window.$message?.success('应用权限分配成功')
    handleBack()
  } catch (error) {
    console.error('保存失败:', error)
    window.$message?.error('保存失败')
  } finally {
    saveLoading.value = false
  }
}

function handleBack() {
  router.push(buildBaseAppPath('/system/role'))
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.role-app-container {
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

.app-grid {
  padding: 16px;
}

.app-card {
  padding: 16px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: var(--sv-card-bg);
}

.app-card:hover {
  border-color: var(--primary-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.app-card-selected {
  border-color: var(--primary-color);
  background: rgba(var(--primary-color-rgb), 0.1);
}

.app-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.app-name {
  font-size: 14px;
}

.app-card-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.app-key {
  font-size: 12px;
}

.app-desc {
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.app-card-footer {
  margin-top: 12px;
}
</style>