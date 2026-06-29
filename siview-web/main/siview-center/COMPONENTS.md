# 通用组件库

本项目包含可复用的通用组件，可在整个应用中使用。

## 组件列表

### CommonModal - 通用弹窗组件

一个功能完整的弹窗组件，用于显示表单、详情等内容。

#### 功能特性

- 默认水平垂直居中
- 可自定义宽度和高度（默认：800px × 500px）
- 支持自定义内容（通过插槽）
- 支持显示/隐藏底部操作按钮
- 支持显示/隐藏关闭按钮
- 支持点击遮罩关闭
- 支持加载状态
- 响应式设计
- 支持深色/浅色主题

#### 安装

组件已集成在项目中，无需额外安装。

#### 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CommonModal } from '@/components/common'

const showModal = ref(false)

function handleConfirm() {
  console.log('点击确定')
  showModal.value = false
}

function handleCancel() {
  console.log('点击取消')
  showModal.value = false
}
</script>

<template>
  <div>
    <button @click="showModal = true">打开弹窗</button>

    <CommonModal
      v-model:visible="showModal"
      title="提示"
      @confirm="handleConfirm"
      @cancel="handleCancel"
    >
      <p>这是一个通用弹窗组件</p>
    </CommonModal>
  </div>
</template>
```

#### 自定义大小

```vue
<CommonModal v-model:visible="showModal" title="自定义大小" width="600px" height="400px">
  <p>宽度：600px，高度：400px</p>
</CommonModal>
```

#### 隐藏底部按钮

```vue
<CommonModal v-model:visible="showModal" title="无底部按钮" :show-footer="false">
  <p>这个弹窗没有底部按钮</p>
</CommonModal>
```

#### 加载状态

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CommonModal } from '@/components/common'

const showModal = ref(false)
const loading = ref(false)

function handleConfirm() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    showModal.value = false
  }, 2000)
}
</script>

<template>
  <CommonModal
    v-model:visible="showModal"
    title="加载示例"
    :loading="loading"
    @confirm="handleConfirm"
  >
    <p>点击确定按钮会显示加载状态</p>
  </CommonModal>
</template>
```

#### 实际使用示例：添加设备

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CommonModal } from '@/components/common'
import { NForm, NFormItem, NInput, NSelect } from 'naive-ui'
import type { FormInst, FormRules } from 'naive-ui'

const showModal = ref(false)
const formRef = ref<FormInst | null>(null)
const loading = ref(false)

const formValue = ref({
  name: '',
  type: 'sensor',
  status: 'online',
  location: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入设备名称', trigger: 'blur' }],
  location: [{ required: true, message: '请输入设备位置', trigger: 'blur' }],
}

function openModal() {
  showModal.value = true
  formValue.value = {
    name: '',
    type: 'sensor',
    status: 'online',
    location: '',
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    // 调用 API 保存数据
    await saveDevice(formValue.value)

    loading.value = false
    showModal.value = false
  } catch (error) {
    loading.value = false
  }
}

function handleCancel() {
  showModal.value = false
}
</script>

<template>
  <div>
    <button @click="openModal">添加设备</button>

    <CommonModal
      v-model:visible="showModal"
      title="添加设备"
      width="600px"
      height="450px"
      :loading="loading"
      @confirm="handleConfirm"
      @cancel="handleCancel"
    >
      <NForm
        ref="formRef"
        :model="formValue"
        :rules="rules"
        label-placement="left"
        label-width="100px"
      >
        <NFormItem label="设备名称" path="name">
          <NInput v-model:value="formValue.name" placeholder="请输入设备名称" />
        </NFormItem>

        <NFormItem label="设备类型" path="type">
          <NSelect
            v-model:value="formValue.type"
            :options="[
              { label: '传感器', value: 'sensor' },
              { label: '执行器', value: 'actuator' },
              { label: '网关', value: 'gateway' },
              { label: '控制器', value: 'controller' },
            ]"
          />
        </NFormItem>

        <NFormItem label="设备状态" path="status">
          <NSelect
            v-model:value="formValue.status"
            :options="[
              { label: '在线', value: 'online' },
              { label: '离线', value: 'offline' },
              { label: '维护中', value: 'maintenance' },
            ]"
          />
        </NFormItem>

        <NFormItem label="设备位置" path="location">
          <NInput v-model:value="formValue.location" placeholder="请输入设备位置" />
        </NFormItem>
      </NForm>
    </CommonModal>
  </div>
</template>
```

#### API

##### Props

| 属性         | 类型             | 默认值  | 必填 | 说明                                        |
| ------------ | ---------------- | ------- | ---- | ------------------------------------------- |
| visible      | boolean          | false   | 是   | 弹窗是否显示，使用 v-model:visible 双向绑定 |
| title        | string           | '标题'  | 否   | 弹窗标题                                    |
| width        | string \| number | '800px' | 否   | 弹窗宽度，支持 px 或数值                    |
| height       | string \| number | '500px' | 否   | 弹窗高度，支持 px 或数值                    |
| showFooter   | boolean          | true    | 否   | 是否显示底部操作按钮                        |
| showClose    | boolean          | true    | 否   | 是否显示右上角关闭按钮                      |
| maskClosable | boolean          | true    | 否   | 点击遮罩层是否关闭弹窗                      |
| closable     | boolean          | true    | 否   | 是否允许关闭弹窗                            |
| loading      | boolean          | false   | 否   | 是否显示加载状态                            |

##### Events

| 事件名         | 参数             | 说明                                   |
| -------------- | ---------------- | -------------------------------------- |
| update:visible | (value: boolean) | 弹窗显示状态变化时触发（用于 v-model） |
| confirm        | -                | 点击确定按钮时触发                     |
| cancel         | -                | 点击取消按钮时触发                     |
| close          | -                | 点击关闭按钮时触发                     |

##### Slots

| 插槽名  | 说明         |
| ------- | ------------ |
| default | 弹窗内容区域 |

#### 类型定义

组件提供了完整的 TypeScript 类型支持：

```typescript
import type { CommonModalProps, CommonModalEmits } from '@/components/common'

// Props 类型
const props: CommonModalProps = {
  visible: false,
  title: '标题',
  width: '800px',
  height: '500px',
}

// Emits 类型
const emit = defineEmits<CommonModalEmits>()
```

#### 导入方式

```typescript
// 方式一：从 common 目录导入（推荐）
import { CommonModal } from '@/components/common'

// 方式二：从 components 根目录导入
import { CommonModal } from '@/components'

// 方式三：直接导入组件文件
import CommonModal from '@/components/common/CommonModal.vue'
```

#### 注意事项

1. 使用 `v-model:visible` 进行双向绑定
2. 弹窗内容超出高度时会自动显示滚动条
3. 滚动条样式已适配深色/浅色主题
4. 建议在 `confirm` 事件中处理表单验证和数据提交
5. 设置 `loading` 为 true 时，确定按钮会显示加载状态并禁用

## 贡献指南

如需添加新的通用组件，请遵循以下步骤：

1. 在 `src/components/common/` 目录下创建新的组件文件
2. 在 `src/components/common/types.ts` 中添加类型定义（如有需要）
3. 在 `src/components/common/index.ts` 中导出组件
4. 在 `src/components/common/README.md` 中添加使用文档
5. 在本文件中添加组件说明
6. 确保组件支持深色/浅色主题

## 许可证

本组件库遵循项目整体许可证。
