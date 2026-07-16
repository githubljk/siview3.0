<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑菜单' : '新增菜单'"
    width="800px"
    height="600px"
    :loading="loading"
    @confirm="handleConfirm"
    @cancel="handleCancel"
    @update:visible="handleVisibleUpdate"
  >
    <NForm
      ref="formRef"
      :model="formValue"
      :rules="rules"
      label-placement="left"
      label-width="120px"
    >
      <NGrid :cols="2" :x-gap="24">
        <NGridItem>
          <NFormItem label="上级菜单">
            <NSelect
              v-model:value="formValue.parentId"
              :options="parentMenuOptions"
              placeholder="选择上级菜单"
              clearable
              filterable
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="菜单类型" path="menuType">
            <NRadioGroup v-model:value="formValue.menuType">
              <NRadio :value="0">目录</NRadio>
              <NRadio :value="1">菜单</NRadio>
              <NRadio :value="2">按钮</NRadio>
            </NRadioGroup>
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="菜单名称" path="menuName">
            <NInput
              v-model:value="formValue.menuName"
              placeholder="请输入菜单名称"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="显示顺序">
            <NInputNumber
              v-model:value="formValue.sort"
              placeholder="请输入显示顺序"
              :min="0"
              style="width: 100%"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem v-if="formValue.menuType !== 2">
          <NFormItem label="路由地址" path="path">
            <NInput
              v-model:value="formValue.path"
              placeholder="请输入路由地址"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem v-if="formValue.menuType === 1">
          <NFormItem label="组件路径" path="component">
            <NInput
              v-model:value="formValue.component"
              placeholder="请输入组件路径"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem v-if="formValue.menuType === 2">
          <NFormItem label="权限标识" path="perms">
            <NInput
              v-model:value="formValue.perms"
              placeholder="请输入权限标识"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem v-if="formValue.menuType !== 2">
          <NFormItem label="是否外链">
            <NRadioGroup v-model:value="formValue.isFrame">
              <NRadio :value="0">是</NRadio>
              <NRadio :value="1">否</NRadio>
            </NRadioGroup>
          </NFormItem>
        </NGridItem>

        <NGridItem v-if="formValue.menuType === 1">
          <NFormItem label="是否缓存">
            <NRadioGroup v-model:value="formValue.isCache">
              <NRadio :value="0">缓存</NRadio>
              <NRadio :value="1">不缓存</NRadio>
            </NRadioGroup>
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="菜单状态">
            <NRadioGroup v-model:value="formValue.status">
              <NRadio :value="0">正常</NRadio>
              <NRadio :value="1">停用</NRadio>
            </NRadioGroup>
          </NFormItem>
        </NGridItem>

        <NGridItem v-if="formValue.menuType !== 2">
          <NFormItem label="是否可见">
            <NRadioGroup v-model:value="formValue.visible">
              <NRadio :value="0">显示</NRadio>
              <NRadio :value="1">隐藏</NRadio>
            </NRadioGroup>
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="图标">
            <NSelect
              v-model:value="formValue.icon"
              :options="antdIconOptions"
              :render-label="renderIconLabel"
              filterable
              clearable
              placeholder="选择图标"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2">
          <NFormItem label="所属应用">
            <NInput
              v-model:value="appKeyDisplay"
              disabled
              placeholder="自动关联当前应用"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2">
          <NFormItem label="备注">
            <NInput
              v-model:value="formValue.remark"
              type="textarea"
              placeholder="请输入备注"
              :rows="3"
            />
          </NFormItem>
        </NGridItem>
      </NGrid>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NSelect, NInputNumber, NGrid, NGridItem, NRadioGroup, NRadio, NIcon } from 'naive-ui'
import { CommonModal } from '@/components/common'
import { getMenuDetail, createMenu, updateMenu, getMenusByAppKey } from '@/api/system/menu'
import type { Menu } from '/#/type/system/menu'
import type { FormInst, FormRules } from 'naive-ui'
import { AppKeyEnum } from '@/enums'
import { antdIconOptions, antdIconLoaders } from './icons'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: Menu
  appKey?: string | null
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}

// ============================================
// 图标选择器:按需懒加载图标组件用于选项预览
// ============================================

/**
 * NSelect 选项渲染:图标预览 + 名称
 * antdIconLoaders[name] 是 Vite import.meta.glob 生成的懒加载函数,
 * 每个图标为独立 chunk,按需加载,不打包整个 @vicons/antd 包
 */
function renderIconLabel(option: { label?: string | number; value?: string | number }) {
  const name = option.value as string
  const loader = antdIconLoaders[name]
  if (!loader) return option.label as string
  return [
    h(
      NIcon,
      { size: 16, style: 'vertical-align: middle; margin-right: 6px;' },
      {
        default: () =>
          h(
            defineAsyncComponent({
              loader,
              delay: 0,
            })
          ),
      }
    ),
    option.label as string,
  ]
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref<FormInst | null>(null)
const loading = ref(false)
const parentMenuOptions = ref<Array<{ label: string; value: number }>>([])

const isEdit = computed(() => props.mode === 'edit')

// 应用名称显示
const appKeyDisplay = computed(() => {
  if (isEdit.value) {
    return formValue.appKey || '未分类'
  }
  return props.appKey || '未分类'
})

const formValue = reactive<Partial<Menu>>({
  parentId: 0,
  menuType: 1,
  menuName: '',
  path: '',
  component: '',
  perms: '',
  isFrame: 1,
  isCache: 0,
  visible: 0,
  status: 0,
  icon: '',
  sort: 0,
  remark: '',
  appKey: undefined,
})

const rules: FormRules = {
  menuName: [
    { required: true, message: '请输入菜单名称', trigger: 'blur' },
    { min: 2, max: 50, message: '菜单名称长度为 2-50 个字符', trigger: 'blur' },
  ],
  menuType: [
    { required: true, type: 'number', message: '请选择菜单类型', trigger: 'change' },
  ],
  path: [
    {
      required: true,
      message: '请输入路由地址',
      trigger: 'blur',
    },
  ],
  component: [
    {
      required: true,
      message: '请输入组件路径',
      trigger: 'blur',
    },
  ],
  perms: [
    {
      required: true,
      message: '请输入权限标识',
      trigger: 'blur',
    },
  ],
}

// 加载上级菜单（只加载同应用下的菜单）
async function loadParentMenus() {
  try {
    const appKey = isEdit.value ? formValue.appKey : props.appKey
    const { data } = await getMenusByAppKey(appKey as any)
    if (data) {
      // 构建扁平化的菜单选项列表（带层级前缀），过滤掉按钮类型(menuType=2)
      const buildFlatOptions = (menus: Partial<Menu>[], parentId = 0, prefix = ''): Array<{ label: string; value: number }> => {
        const options: Array<{ label: string; value: number }> = []
        menus
          .filter(item => item.parentId === parentId && item.id !== formValue.id && item.menuType !== 2)
          .forEach(item => {
            const label = prefix + item.menuName
            options.push({ label, value: item.id! })
            // 递归添加子菜单
            const childOptions = buildFlatOptions(menus, item.id!, prefix + '  ')
            options.push(...childOptions)
          })
        return options
      }
      parentMenuOptions.value = buildFlatOptions(data as Partial<Menu>[])
      parentMenuOptions.value.unshift({ label: '顶级菜单', value: 0 })
    }
  } catch (error) {
    console.error('加载上级菜单失败:', error)
    parentMenuOptions.value = [{ label: '顶级菜单', value: 0 }]
  }
}

function resetForm() {
  // 先清除所有字段（包括编辑时遗留的id等字段）
  Object.keys(formValue).forEach(key => {
    delete (formValue as any)[key]
  })
  // 重新设置默认值
  Object.assign(formValue, {
    parentId: 0,
    menuType: 1,
    menuName: '',
    path: '',
    component: '',
    perms: '',
    isFrame: 1,
    isCache: 0,
    visible: 0,
    status: 0,
    icon: '',
    sort: 0,
    remark: '',
    appKey: undefined,
  })
}

async function loadMenuData() {
  if (props.mode === 'edit' && props.initialData?.id) {
    loading.value = true
    try {
      const { data } = await getMenuDetail(props.initialData.id)
      if (data) {
        Object.assign(formValue, data)
      }
    } catch (error) {
      console.error('加载菜单详情失败:', error)
      window.$message?.error('加载菜单详情失败')
      emit('update:visible', false)
    } finally {
      loading.value = false
    }
  } else {
    resetForm()
    // 新增时自动填充appKey
    if (props.appKey) {
      formValue.appKey = props.appKey as AppKeyEnum
    }
    if (props.initialData?.parentId !== undefined) {
      formValue.parentId = props.initialData.parentId
    }
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    // 构建提交数据
    let submitData: Partial<Menu> = { ...formValue }

    // 新增时必须删除id字段，编辑时保留id
    if (isEdit.value) {
      submitData.id = formValue.id
      submitData.appKey = formValue.appKey
    } else {
      // 新增模式：确保不传递id字段
      delete submitData.id
      submitData.appKey = props.appKey as AppKeyEnum | undefined
    }

    if (isEdit.value) {
      await updateMenu(submitData as Menu)
      window.$message?.success('修改成功')
    } else {
      await createMenu(submitData as Menu)
      window.$message?.success('新增成功')
    }

    emit('update:visible', false)
    emit('submit', true)
  } catch (error: any) {
    console.error('提交失败:', error)
    // 处理后端返回的验证错误数组
    const errorMsg = extractErrorMessage(error)
    window.$message?.error(errorMsg, { duration: 5000 })
  } finally {
    loading.value = false
  }
}

// 提取错误消息
function extractErrorMessage(error: any): string {
  if (Array.isArray(error)) {
    // 后端返回的错误数组
    const messages = error.flat().map((item: any) => {
      if (typeof item === 'string') return item
      if (item?.message) return item.message
      if (item?.msg) return item.msg
      return String(item)
    }).filter(Boolean)
    return messages.join('; ') || '提交失败'
  }
  if (typeof error === 'string') return error
  if (error?.message) return error.message
  if (error?.msg) return error.msg
  return '提交失败'
}

function handleCancel() {
  emit('update:visible', false)
}

function handleVisibleUpdate(value: boolean) {
  emit('update:visible', value)
}

watch(
  () => props.visible,
  newVal => {
    if (newVal) {
      loadParentMenus()
      loadMenuData()
    }
  }
)
</script>