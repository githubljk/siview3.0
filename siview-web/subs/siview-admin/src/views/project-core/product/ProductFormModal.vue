<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑产品' : '新增产品'"
    width="600px"
    height="520px"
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
      label-width="100px"
    >
      <NFormItem label="产品名称" path="name">
        <NInput v-model:value="formValue.name" placeholder="请输入产品名称" />
      </NFormItem>

      <NFormItem label="产品标识" path="sign">
        <NInput v-model:value="formValue.sign" placeholder="请输入产品标识" :disabled="isEdit" />
      </NFormItem>

      <NFormItem label="产品类型" path="productTypeId">
        <NTreeSelect
          v-model:value="formValue.productTypeId"
          :options="productTypeOptions"
          placeholder="请选择产品类型"
          :disabled="isEdit"
          filterable
          :default-expand-all="true"
        />
      </NFormItem>

      <NFormItem label="显示顺序" path="sort">
        <NInputNumber
          v-model:value="formValue.sort"
          placeholder="请输入显示顺序"
          :min="0"
          style="width: 100%"
        />
      </NFormItem>

      <NFormItem label="状态" path="status">
        <NSwitch
          :value="formValue.status !== StatusEnum.FORBIDDEN"
          @update:value="formValue.status = $event ? StatusEnum.NORMAL : StatusEnum.FORBIDDEN"
        />
      </NFormItem>

      <NFormItem label="描述" path="description">
        <NInput
          v-model:value="formValue.description"
          type="textarea"
          placeholder="请输入描述"
          :rows="3"
        />
      </NFormItem>

      <NFormItem label="备注" path="remark">
        <NInput
          v-model:value="formValue.remark"
          type="textarea"
          placeholder="请输入备注"
          :rows="2"
        />
      </NFormItem>
    </NForm>
  </CommonModal>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInput, NInputNumber, NTreeSelect, NSwitch } from 'naive-ui'
import { CommonModal } from '@/components/common'
import {
  createProduct,
  updateProduct,
  getProductDetail,
} from '@/api/project-core/product'
import { listProductType } from '@/api/project-core/product-type'
import type { ProductVO, ProductTypeVO } from '/#/type/project'
import type { FormInst, FormRules, TreeSelectOption } from 'naive-ui'
import { StatusEnum } from '@/enums'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: ProductVO
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'submit', success: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref<FormInst | null>(null)
const loading = ref(false)
const isEdit = computed(() => props.mode === 'edit')

/** 产品类型树选项 */
const productTypeOptions = ref<TreeSelectOption[]>([])

const formValue = reactive<ProductVO>({
  id: undefined,
  name: '',
  sign: '',
  productTypeId: undefined as unknown as number,
  description: '',
  status: StatusEnum.NORMAL,
  sort: 0,
  remark: '',
})

/** 将产品类型树转为 TreeSelect 选项 */
function buildTypeTreeOptions(nodes: ProductTypeVO[]): TreeSelectOption[] {
  return nodes.map(node => ({
    label: node.name,
    key: node.id!,
    children: node.children?.length ? buildTypeTreeOptions(node.children) : undefined,
  }))
}

/** 加载产品类型选项 */
async function loadProductTypeOptions() {
  try {
    const { data } = await listProductType()
    productTypeOptions.value = buildTypeTreeOptions(data || [])
  } catch (error) {
    console.error('加载产品类型选项失败:', error)
  }
}

const rules: FormRules = {
  name: [
    { required: true, message: '请输入产品名称', trigger: 'blur' },
    { min: 2, max: 50, message: '产品名称长度为 2-50 个字符', trigger: 'blur' },
  ],
  sign: [
    { required: true, message: '请输入产品标识', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9_-]*$/,
      message: '标识以字母开头，只允许字母、数字、下划线、横线',
      trigger: 'blur',
    },
  ],
  productTypeId: [
    { required: true, message: '请选择产品类型', trigger: 'change' },
  ],
}

function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    name: '',
    sign: '',
    productTypeId: undefined,
    description: '',
    status: StatusEnum.NORMAL,
    sort: 0,
    remark: '',
  })
}

async function loadData() {
  loading.value = true
  try {
    await loadProductTypeOptions()
    if (isEdit.value && props.initialData?.id) {
      const { data } = await getProductDetail(props.initialData.id)
      if (data) {
        Object.assign(formValue, {
          ...data,
          status: data.status ?? StatusEnum.NORMAL,
        })
      }
    } else {
      resetForm()
    }
  } catch (error) {
    console.error('加载产品表单数据失败:', error)
    window.$message?.error('加载产品表单数据失败')
    emit('update:visible', false)
  } finally {
    loading.value = false
  }
}

async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    if (isEdit.value) {
      await updateProduct(formValue)
      window.$message?.success('修改成功')
    } else {
      await createProduct(formValue)
      window.$message?.success('新增成功')
    }

    emit('update:visible', false)
    emit('submit', true)
  } catch (error: any) {
    if (error?.fields || Array.isArray(error)) {
      const errorMsg = Array.isArray(error)
        ? error
            .map((e: any) => e?.message)
            .filter(Boolean)
            .join('; ')
        : Object.values(error.fields || {})
            .flat()
            .map((e: any) => e?.message)
            .filter(Boolean)
            .join('; ')
      window.$message?.error(errorMsg, { duration: 5000 })
    } else {
      console.error('提交失败:', error)
      window.$message?.error(error?.message || '提交失败')
    }
  } finally {
    loading.value = false
  }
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
    if (newVal) loadData()
  }
)
</script>
