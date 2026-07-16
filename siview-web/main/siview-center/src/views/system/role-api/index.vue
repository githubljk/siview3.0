<template>
  <div class="role-api-container">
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
          <NText strong style="font-size: 16px"> {{ roleInfo.roleName }} - API权限配置 </NText>
          <NTag v-if="roleInfo.roleKey" type="info" size="small">
            {{ roleInfo.roleKey }}
          </NTag>
        </NSpace>
        <NSpace :size="16">
          <NButton
            type="primary"
            :loading="saveLoading"
            :disabled="!hasChanges"
            @click="handleSave"
          >
            保存
          </NButton>
        </NSpace>
      </NSpace>
    </NCard>

    <!-- 应用 Tab + 服务/API 左右分栏 -->
    <NCard class="content-card">
      <NSpin :show="loading">
        <div class="tab-content">
          <!-- 有应用时：Tabs + 末尾的➕新增应用按钮 -->
          <div v-if="appTabs.length > 0" class="tabs-wrapper">
            <!-- 应用标签 -->
            <div class="app-tab-list">
              <div
                v-for="tab in appTabs"
                :key="tab.appKey"
                class="app-tab-item"
                :class="{ active: tab.appKey === activeAppKey }"
                @click="handleAppChange(tab.appKey)"
              >
                {{ tab.appName }}
                <span class="app-tab-close" @click.stop="handleAppClose(tab.appKey)">×</span>
              </div>
            </div>

            <!-- ➕新增应用按钮 -->
            <AddButton
              class="add-app-btn"
              button-text="新增应用"
              panel-title="选择要新增的应用"
              empty-text="没有可新增的应用"
              :items="unbindAppItems"
              :loading="addAppLoading"
              @add="handleAddApps"
            />
          </div>

          <!-- 左右分栏：左服务列表 + 右API列表 -->
          <div v-if="appTabs.length > 0" class="split-layout">
            <!-- 左侧：服务列表 -->
            <div class="service-panel">
              <div class="panel-header">
                <NText depth="2" class="panel-title">服务列表</NText>
              </div>
              <NScrollbar class="service-scroll">
                <div v-if="currentAppServices.length > 0" class="service-list">
                  <div
                    v-for="svc in currentAppServices"
                    :key="svc.serviceCode"
                    class="service-item"
                    :class="{ 'service-active': svc.serviceCode === activeServiceCode }"
                    @click="handleServiceChange(svc.serviceCode)"
                  >
                    <NIcon size="14" class="svc-icon">
                      <CloudServerOutlined />
                    </NIcon>
                    <NText class="svc-name">{{ svc.serviceName || svc.serviceCode }}</NText>
                    <NButton
                      quaternary
                      circle
                      size="tiny"
                      class="svc-remove"
                      @click.stop="handleRemoveService(svc.serviceCode)"
                    >
                      <template #icon>
                        <NIcon><CloseOutlined /></NIcon>
                      </template>
                    </NButton>
                  </div>
                </div>
                <NEmpty v-else description="该应用暂无服务" style="padding: 32px 0" />
              </NScrollbar>
              <!-- 新增服务按钮，放在服务列表下方 -->
              <div class="service-add-wrapper">
                <AddButton
                  button-text="新增服务"
                  panel-title="选择要新增的服务"
                  empty-text="没有可新增的服务"
                  :items="unbindServiceItems"
                  :loading="addServiceLoading"
                  @add="handleAddServices"
                />
              </div>
            </div>

            <!-- 右侧：API 列表（按 module 分组） -->
            <div class="permission-panel">
              <NSpin :show="permLoading">
                <div v-if="activeServiceCode" class="permission-content">
                  <div class="perm-header">
                    <NText strong> {{ getServiceName(activeServiceCode) }} - API 权限 </NText>
                    <NText depth="3">
                      已选 {{ countCheckedInService }} / {{ currentServicePermissions.length }}
                    </NText>
                  </div>
                  <NScrollbar class="perm-scroll">
                    <div v-if="currentPermGroups.length > 0" class="perm-groups">
                      <div
                        v-for="group in currentPermGroups"
                        :key="group.module"
                        class="perm-group"
                      >
                        <div class="group-header">
                          <NCheckbox
                            :checked="isGroupAllChecked(group)"
                            :indeterminate="isGroupIndeterminate(group)"
                            @update:checked="(v: boolean) => handleGroupCheckAll(group, v)"
                          >
                            <NText strong>{{ group.module }}</NText>
                          </NCheckbox>
                          <NText depth="3" class="group-count">
                            {{ countCheckedInGroup(group) }}/{{ group.permissions.length }}
                          </NText>
                        </div>
                        <div class="group-perms">
                          <div
                            v-for="perm in group.permissions"
                            :key="perm.id"
                            class="permission-item"
                            :class="{ 'permission-selected': boundPermissionIds.has(perm.id!) }"
                          >
                            <NCheckbox
                              :checked="boundPermissionIds.has(perm.id!)"
                              @update:checked="(v: boolean) => handlePermissionCheck(perm.id!, v)"
                            />
                            <NText class="perm-name">{{ perm.permName }}</NText>
                            <NTag v-if="perm.method" size="small" type="info" class="perm-method">
                              {{ perm.method }}
                            </NTag>
                            <NText depth="3" class="perm-url">{{
                              perm.url || perm.uriPattern
                            }}</NText>
                          </div>
                        </div>
                      </div>
                    </div>
                    <NEmpty v-else description="该服务暂无API权限" style="padding: 32px 0" />
                  </NScrollbar>
                </div>
                <NEmpty v-else description="请从左侧选择一个服务" style="padding: 64px 0" />
              </NSpin>
            </div>
          </div>

          <!-- 空状态：引导新增应用 -->
          <NEmpty v-else description="暂未绑定任何应用">
            <template #extra>
              <AddButton
                button-text="新增应用"
                panel-title="选择要新增的应用"
                empty-text="没有可新增的应用"
                :items="unbindAppItems"
                :loading="addAppLoading"
                @add="handleAddApps"
              />
            </template>
          </NEmpty>
        </div>
      </NSpin>
    </NCard>
  </div>
</template>

<script setup lang="ts">
/**
 * 角色API权限配置页面
 *
 * 三层关系：
 * 1. Tab 级 = 角色绑定的应用（➕新增/×解绑）
 * 2. Tab 内左侧 = 该应用的服务列表（➕新增/×移除）
 * 3. Tab 内右侧 = 选中服务的 API 列表，按 module 分组，勾选状态实时同步
 */
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  NCard,
  NButton,
  NSpace,
  NCheckbox,
  NText,
  NTag,
  NDivider,
  NIcon,
  NEmpty,
  NSpin,
  NScrollbar,
} from 'naive-ui'
import { ArrowLeftOutlined, CloudServerOutlined, CloseOutlined } from '@vicons/antd'
import { useRoleApiPermission } from '@/hooks/role/useRoleApiPermission'
import type { PermissionModuleGroup } from '@/hooks/role/useRoleApiPermission'
import AddButton from './AddButton.vue'
import type { AddButtonItem } from './AddButton.vue'

const route = useRoute()

/** 从路由参数获取角色ID */
const roleId = computed(() => Number(route.query.roleId))

const {
  roleInfo,
  appTabs,
  activeAppKey,
  activeServiceCode,
  boundPermissionIds,
  loading,
  permLoading,
  saveLoading,
  addAppLoading,
  addServiceLoading,
  currentAppServices,
  currentServicePermissions,
  currentPermGroups,
  hasChanges,
  unbindApps,
  unbindServicesForApp,
  loadData,
  handleAppChange,
  handleServiceChange,
  handlePermissionCheck,
  handleGroupCheckAll,
  handleSave,
  handleAddApps,
  handleRemoveApp,
  handleAddServices,
  handleRemoveService,
  handleBack,
} = useRoleApiPermission(roleId)

/** 未绑定应用列表转 AddButton items */
const unbindAppItems = computed<AddButtonItem[]>(() =>
  unbindApps.value.map(app => ({
    key: app.appKey,
    label: app.appName || app.appKey,
    sublabel: app.appKey,
  }))
)

/** 当前应用可新增服务转 AddButton items */
const unbindServiceItems = computed<AddButtonItem[]>(() =>
  unbindServicesForApp.value.map(svc => ({
    key: svc.serviceCode,
    label: svc.serviceName || svc.serviceCode,
    sublabel: svc.serviceCode,
  }))
)

/** 获取服务名称 */
function getServiceName(serviceCode: string): string {
  const svc = currentAppServices.value.find(s => s.serviceCode === serviceCode)
  return svc?.serviceName || serviceCode
}

/** 当前服务中已勾选的权限数 */
const countCheckedInService = computed(
  () =>
    currentServicePermissions.value.filter(p => p.id != null && boundPermissionIds.value.has(p.id))
      .length
)

/** 某分组是否全选 */
function isGroupAllChecked(group: PermissionModuleGroup): boolean {
  return (
    group.permissions.length > 0 &&
    group.permissions.every(p => p.id != null && boundPermissionIds.value.has(p.id))
  )
}

/** 某分组是否半选 */
function isGroupIndeterminate(group: PermissionModuleGroup): boolean {
  const checked = group.permissions.filter(
    p => p.id != null && boundPermissionIds.value.has(p.id)
  ).length
  return checked > 0 && checked < group.permissions.length
}

/** 某分组已勾选数 */
function countCheckedInGroup(group: PermissionModuleGroup): number {
  return group.permissions.filter(p => p.id != null && boundPermissionIds.value.has(p.id)).length
}

/**
 * Tab 关闭按钮 -> 弹确认对话框 -> 解绑应用
 */
function handleAppClose(appKey: string) {
  window.$dialog?.warning({
    title: '解绑应用',
    content: '解绑该应用将同时移除其下所有服务的API权限，确定继续吗？',
    positiveText: '确定解绑',
    negativeText: '取消',
    onPositiveClick: () => handleRemoveApp(appKey),
  })
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.role-api-container {
  --primary-color-rgb: 14, 165, 233;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.header-card,
.content-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.tab-content {
  padding: 16px;
}

/* === 应用 Tab 容器 === */
.tabs-wrapper {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 4px 0;
}

/* 用自定义标签替代 NTabs 原生导航 */
.app-tab-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.app-tab-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 14px;
  border: 1px solid var(--sv-card-border);
  border-radius: 4px;
  background: var(--sv-card-bg);
  color: var(--sv-text-secondary);
  font-size: 13px;
  cursor: pointer;
  user-select: none;
  transition: all 0.2s;
  white-space: nowrap;
}

.app-tab-item:hover {
  border-color: rgba(var(--primary-color-rgb), 0.35);
  color: var(--primary-color);
  background: rgba(var(--primary-color-rgb), 0.05);
}

.app-tab-item.active {
  border-color: var(--primary-color);
  background: var(--primary-color);
  color: #fff;
  font-weight: 500;
}

.app-tab-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  margin-left: 2px;
  font-size: 20px;
  opacity: 0.5;
  transition:
    opacity 0.2s,
    background 0.2s;
}

.app-tab-item:hover .app-tab-close {
  opacity: 0.8;
}

.app-tab-close:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.2);
}

.add-app-btn {
  flex-shrink: 0;
}

/* === 左右分栏 === */
.split-layout {
  display: flex;
  gap: 16px;
  min-height: 400px;
  margin-top: 16px;
}

/* === 左侧：服务面板 === */
.service-panel {
  width: 280px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--sv-card-border);
  border-radius: 8px;
  background: var(--sv-card-bg);
  overflow: hidden;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: rgba(var(--primary-color-rgb), 0.05);
  border-bottom: 1px solid var(--sv-card-border);
}

.panel-title {
  font-size: 14px;
  font-weight: 600;
}

.service-scroll {
  flex: 1;
  max-height: calc(100vh - 420px);
  min-height: 280px;
}

.service-add-wrapper {
  padding: 8px 12px;
  border-top: 1px solid var(--sv-card-border);
}

.service-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px;
}

.service-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition:
    background 0.2s,
    border-color 0.2s;
  border: 1px solid transparent;
}

.service-item:hover {
  background: rgba(var(--primary-color-rgb), 0.06);
}

.service-active {
  background: rgba(var(--primary-color-rgb), 0.1);
  border-color: rgba(var(--primary-color-rgb), 0.25);
}

.svc-icon {
  flex-shrink: 0;
  opacity: 0.6;
}

.svc-name {
  flex: 1;
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.svc-remove {
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 0.2s;
}

.service-item:hover .svc-remove {
  opacity: 0.6;
}

/* === 右侧：API 权限面板 === */
.permission-panel {
  flex: 1;
  min-width: 0;
  border: 1px solid var(--sv-card-border);
  border-radius: 8px;
  background: var(--sv-card-bg);
  overflow: hidden;
}

.permission-content {
  display: flex;
  flex-direction: column;
}

.perm-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: rgba(var(--primary-color-rgb), 0.05);
  border-bottom: 1px solid var(--sv-card-border);
}

.perm-scroll {
  max-height: calc(100vh - 420px);
  min-height: 280px;
}

.perm-groups {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
}

/* 分组：仅头部背景，无外边框 */
.perm-group {
  border-radius: 6px;
  overflow: hidden;
}

.group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: rgba(var(--primary-color-rgb), 0.06);
  border-radius: 6px;
}

.group-count {
  font-size: 12px;
}

.group-perms {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 4px 2px;
}

/* 权限项：无边框，hover 高亮 */
.permission-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background 0.2s;
}

.permission-item:hover {
  background: rgba(var(--primary-color-rgb), 0.06);
}

.permission-selected {
  background: rgba(var(--primary-color-rgb), 0.1);
}

.perm-name {
  font-size: 14px;
}

.perm-method {
  flex-shrink: 0;
}

.perm-url {
  font-size: 12px;
  opacity: 0.6;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
