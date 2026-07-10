<template>
  <CommonModal
    :visible="visible"
    :title="isEdit ? '编辑项目' : '新增项目'"
    width="700px"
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
      label-width="100px"
    >
      <NGrid :cols="2" :x-gap="24">
        <NGridItem>
          <NFormItem label="项目名称" path="name">
            <NInput v-model:value="formValue.name" placeholder="请输入项目名称" />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="项目标识" path="sign">
            <NInput
              v-model:value="formValue.sign"
              placeholder="请输入项目标识"
              :disabled="isEdit"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="开始时间" path="startTime">
            <NDatePicker
              v-model:value="formValue.startTime"
              type="date"
              placeholder="请选择开始时间"
              style="width: 100%"
              clearable
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="结束时间" path="endTime">
            <NDatePicker
              v-model:value="formValue.endTime"
              type="date"
              placeholder="请选择结束时间"
              style="width: 100%"
              clearable
            />
          </NFormItem>
        </NGridItem>

        <NGridItem>
          <NFormItem label="显示顺序" path="sort">
            <NInputNumber
              v-model:value="formValue.sort"
              placeholder="请输入显示顺序"
              :min="0"
              style="width: 100%"
            />
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2">
          <NFormItem label="预览图">
            <div class="preview-upload">
              <NUpload
                v-model:file-list="fileList"
                :max="1"
                accept="image/*"
                :show-file-list="false"
                :custom-request="handleUpload"
                :disabled="!formValue.sign || uploadLoading"
              >
                <NButton :loading="uploadLoading" :disabled="!formValue.sign">
                  {{ formValue.previewImage || refreshKey > 0 ? '重新上传' : '上传图片' }}
                </NButton>
              </NUpload>
              <div v-if="!formValue.sign" class="upload-tip">请先填写项目标识后再上传</div>
              <div class="preview-wrapper">
                <ProjectPreviewImage
                  :sign="formValue.sign"
                  :refresh-key="refreshKey"
                  :width="200"
                  :height="120"
                  previewable
                />
              </div>
            </div>
          </NFormItem>
        </NGridItem>

        <NGridItem :span="2">
          <NFormItem label="备注" path="remark">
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
import {
  NForm,
  NFormItem,
  NInput,
  NInputNumber,
  NGrid,
  NGridItem,
  NDatePicker,
  NUpload,
} from 'naive-ui'
import type { UploadFileInfo, FormInst, FormRules } from 'naive-ui'
import { CommonModal } from '@/components/common'
import ProjectPreviewImage from './components/ProjectPreviewImage.vue'
import {
  createProjectInfo,
  updateProjectInfo,
  getProjectInfoDetail,
  checkProjectSignUnique,
  uploadProjectPreviewImage,
} from '@/api/project-admin/project-info'
import type { ProjectInfo } from '/#/type/project'

interface Props {
  visible: boolean
  mode: 'add' | 'edit'
  initialData?: ProjectInfo
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  /** 提交结果：success + 被编辑/新增项目的 sign（用于父组件定向刷新该项目的预览图） */
  (e: 'submit', success: boolean, sign?: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref<FormInst | null>(null)
const loading = ref(false)
const isEdit = computed(() => props.mode === 'edit')

/** 预览图上传状态 */
const uploadLoading = ref(false)
/** 预览图刷新键：上传成功后 bump，触发组件重新拉取 */
const refreshKey = ref(0)
/** NUpload 文件列表，上传成功后清空以允许再次选择 */
const fileList = ref<UploadFileInfo[]>([])

const formValue = reactive<ProjectInfo>({
  id: undefined,
  name: '',
  sign: '',
  startTime: undefined,
  endTime: undefined,
  sort: 0,
  remark: '',
})

/** 表单校验规则 */
const rules: FormRules = {
  name: [
    { required: true, message: '请输入项目名称', trigger: 'blur' },
    { min: 2, max: 50, message: '项目名称长度为 2-50 个字符', trigger: 'blur' },
  ],
  sign: [
    { required: true, message: '请输入项目标识', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9_-]*$/,
      message: '标识以字母开头，只允许字母、数字、下划线、横线',
      trigger: 'blur',
    },
    {
      validator: async (_rule: any, value: string) => {
        if (!value || isEdit.value) return
        const { data } = await checkProjectSignUnique(value)
        if (!data) throw new Error('项目标识已存在')
      },
      trigger: 'blur',
    },
  ],
}

/** 重置表单 */
function resetForm() {
  Object.assign(formValue, {
    id: undefined,
    name: '',
    sign: '',
    startTime: undefined,
    endTime: undefined,
    sort: 0,
    remark: '',
    previewImage: undefined,
  })
  refreshKey.value = 0
}

/** 加载数据 */
async function loadData() {
  if (isEdit.value && props.initialData?.sign) {
    loading.value = true
    try {
      const { data } = await getProjectInfoDetail(props.initialData.sign)
      if (data) {
        Object.assign(formValue, data)
        // 预览图由 ProjectPreviewImage 组件根据 sign 自动拉取
      }
    } catch (error) {
      console.error('加载项目详情失败:', error)
      window.$message?.error('加载项目详情失败', { duration: 5000 })
      emit('update:visible', false)
    } finally {
      loading.value = false
    }
  } else {
    resetForm()
  }
}

/** 确认提交 */
async function handleConfirm() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const submitData = { ...formValue }

    if (isEdit.value) {
      await updateProjectInfo(submitData)
      window.$message?.success('修改成功')
    } else {
      await createProjectInfo(submitData)
      window.$message?.success('新增成功')
    }

    emit('update:visible', false)
    // 回传 sign，父组件定向刷新该项目的预览图（而非全表刷新）
    emit('submit', true, submitData.sign)
  } catch (error: any) {
    console.error('提交失败:', error)
    const errorMsg = Array.isArray(error)
      ? error
          .flat()
          .map((e: any) => e?.message || e?.msg || String(e))
          .filter(Boolean)
          .join('; ')
      : error?.message || '提交失败'
    window.$message?.error(errorMsg, { duration: 5000 })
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

/** 自定义上传：上传预览图 */
async function handleUpload({ file }: { file: UploadFileInfo }) {
  if (!formValue.sign) {
    window.$message?.warning('请先填写项目标识')
    return
  }
  if (!file.file) return

  uploadLoading.value = true
  try {
    await uploadProjectPreviewImage(formValue.sign, file.file)
    window.$message?.success('预览图上传成功')
    // bump 刷新键，触发 ProjectPreviewImage 组件重新拉取
    refreshKey.value = Date.now()
    // 清空文件列表，允许用户再次选择新文件上传
    fileList.value = []
  } catch (error) {
    console.error('预览图上传失败:', error)
    window.$message?.error('预览图上传失败')
  } finally {
    uploadLoading.value = false
  }
}

watch(
  () => props.visible,
  newVal => {
    if (newVal) loadData()
  }
)
</script>

<style scoped>
.preview-upload {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.upload-tip {
  font-size: 12px;
  color: #999;
}
.preview-wrapper {
  max-width: 200px;
}
</style>
