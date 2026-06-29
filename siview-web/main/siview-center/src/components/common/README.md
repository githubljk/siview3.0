# 通用组件

此目录包含项目的通用组件，可在整个应用中重复使用。

## CommonModal - 通用弹窗组件

一个功能完整的弹窗组件，用于显示表单、详情等内容。

### 特性

- 默认水平垂直居中
- 可自定义宽度和高度（默认：800px × 500px）
- 智能高度控制，自动适应视口大小
- 内容区域自动显示滚动条，不会超出弹窗范围
- 支持自定义内容
- 支持显示/隐藏底部操作按钮
- 支持显示/隐藏关闭按钮
- 支持点击遮罩关闭
- 支持加载状态
- 响应式设计
- 完整的 TypeScript 类型支持

### Props

| 属性         | 类型             | 默认值  | 说明             |
| ------------ | ---------------- | ------- | ---------------- |
| visible      | boolean          | false   | 弹窗是否显示     |
| title        | string           | '标题'  | 弹窗标题         |
| width        | string \| number | '800px' | 弹窗宽度         |
| height       | string \| number | '500px' | 弹窗最大高度     |
| showFooter   | boolean          | true    | 是否显示底部按钮 |
| showClose    | boolean          | true    | 是否显示关闭按钮 |
| maskClosable | boolean          | true    | 点击遮罩是否关闭 |
| closable     | boolean          | true    | 是否可关闭       |
| loading      | boolean          | false   | 是否显示加载状态 |

### Events

| 事件名         | 参数             | 说明                   |
| -------------- | ---------------- | ---------------------- |
| update:visible | (value: boolean) | 弹窗显示状态变化时触发 |
| confirm        | -                | 点击确定按钮时触发     |
| cancel         | -                | 点击取消按钮时触发     |
| close          | -                | 点击关闭按钮时触发     |

### Slots

| 插槽名  | 说明                                     |
| ------- | ---------------------------------------- |
| default | 弹窗内容区域，内容超出时会自动显示滚动条 |

### 布局说明

弹窗采用智能高度控制：

- 弹窗最大高度自动计算，不超过 `calc(100vh - 40px)`
- 内容区域超出高度时自动显示滚动条
- 头部和底部区域固定，不会被压缩
- 使用 flexbox 布局确保各部分正确显示

### 使用示例

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CommonModal } from '@/components/common'

const showModal = ref(false)
const modalLoading = ref(false)

function openModal() {
  showModal.value = true
}

function handleConfirm() {
  modalLoading.value = true

  // 执行异步操作
  setTimeout(() => {
    modalLoading.value = false
    showModal.value = false
  }, 1000)
}

function handleCancel() {
  showModal.value = false
}
</script>

<template>
  <div>
    <button @click="openModal">打开弹窗</button>

    <CommonModal
      v-model:visible="showModal"
      title="添加设备"
      width="600px"
      height="400px"
      :loading="modalLoading"
      @confirm="handleConfirm"
      @cancel="handleCancel"
    >
      <div>
        <!-- 这里可以放很多内容，超出时会自动显示滚动条 -->
        <p>内容1</p>
        <p>内容2</p>
        <p>内容3</p>
        <!-- ... 更多内容 ... -->
      </div>
    </CommonModal>
  </div>
</template>
```

### 实际使用示例：添加设备表单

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
  battery: '100',
  description: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入设备名称', trigger: 'blur' }],
  location: [{ required: true, message: '请输入设备位置', trigger: 'blur' }],
}

function openAddModal() {
  showModal.value = true
  formValue.value = {
    name: '',
    type: 'sensor',
    status: 'online',
    location: '',
    battery: '100',
    description: '',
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
    <button @click="openAddModal">添加设备</button>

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

        <NFormItem label="电池电量">
          <NInput v-model:value="formValue.battery" :min="0" :max="100" placeholder="0-100">
            <template #suffix>%</template>
          </NInput>
        </NFormItem>

        <NFormItem label="设备描述">
          <NInput
            v-model:value="formValue.description"
            type="textarea"
            placeholder="请输入设备描述"
            :rows="3"
          />
        </NFormItem>
      </NForm>
    </CommonModal>
  </div>
</template>
```

### 在组件中导入

```typescript
// 方式一：从 common 目录导入（推荐）
import { CommonModal } from '@/components/common'

// 方式二：从 components 根目录导入
import { CommonModal } from '@/components'

// 方式三：直接导入组件文件
import CommonModal from '@/components/common/CommonModal.vue'
```

### 类型定义

如果需要使用类型，可以这样导入：

```typescript
import type { CommonModalProps, CommonModalEmits } from '@/components/common'
```
