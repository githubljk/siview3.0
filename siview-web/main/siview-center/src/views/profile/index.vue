<template>
  <div class="profile-container">
    <NSpin :show="pageLoading">
      <!-- 用户信息卡片 -->
      <NCard class="profile-card">
        <div class="profile-header">
          <!-- 头像区域 -->
          <div class="avatar-section">
            <div class="avatar-wrapper" @click="handleAvatarClick">
              <img v-if="avatarUrl" :src="avatarUrl" alt="avatar" class="avatar-img" />
              <span v-else class="avatar-text">
                {{ userInfo?.nickName?.charAt(0)?.toUpperCase() || 'U' }}
              </span>
              <div v-if="isEditing" class="avatar-overlay">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
                  />
                </svg>
              </div>
            </div>
            <input
              ref="avatarInputRef"
              type="file"
              accept="image/*"
              style="display: none"
              @change="handleAvatarChange"
            />
          </div>

          <!-- 用户名和角色 -->
          <div class="user-summary">
            <h2 class="user-name">{{ userInfo?.nickName || '-' }}</h2>
            <div class="user-meta">
              <NTag size="small" type="info">{{ userInfo?.userName || '-' }}</NTag>
              <NTag v-if="userInfo?.roles?.length" size="small" type="success">
                {{ userInfo.roles.map(r => r.roleKey).join(', ') }}
              </NTag>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="profile-actions">
            <NButton v-if="!isEditing" type="primary" @click="enterEditMode"> 编辑资料 </NButton>
            <template v-else>
              <NButton type="primary" :loading="submitLoading" @click="handleSubmit">
                保存
              </NButton>
              <NButton @click="cancelEdit">取消</NButton>
            </template>
          </div>
        </div>

        <NDivider />

        <!-- 查看模式 -->
        <div v-if="!isEditing" class="info-grid">
          <div class="info-item">
            <span class="info-label">用户名</span>
            <span class="info-value">{{ userInfo?.userName || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">用户昵称</span>
            <span class="info-value">{{ userInfo?.nickName || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">手机号</span>
            <span class="info-value">{{ userInfo?.phoneNumber || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">邮箱</span>
            <span class="info-value">{{ userInfo?.email || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">性别</span>
            <span class="info-value">{{
              formatLabel(DictTypeEnum.SYS_USER_SEX_ENUM, userInfo?.sex)
            }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">用户类型</span>
            <span class="info-value">{{
              formatLabel(DictTypeEnum.SYS_USER_TYPE_ENUM, userInfo?.userType)
            }}</span>
          </div>
          <div class="info-item span-full">
            <span class="info-label">备注</span>
            <span class="info-value">{{ userInfo?.remark || '-' }}</span>
          </div>
        </div>

        <!-- 编辑模式 -->
        <NForm
          v-else
          ref="formRef"
          :model="formValue"
          :rules="rules"
          label-placement="left"
          label-width="100px"
        >
          <NGrid :cols="2" :x-gap="24">
            <NGridItem>
              <NFormItem label="用户名">
                <NInput :value="formValue.userName" disabled />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="用户昵称" path="nickName">
                <NInput v-model:value="formValue.nickName" placeholder="请输入用户昵称" />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="手机号" path="phoneNumber">
                <NInput v-model:value="formValue.phoneNumber" placeholder="请输入手机号" />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="邮箱" path="email">
                <NInput v-model:value="formValue.email" placeholder="请输入邮箱" />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="性别">
                <NSelect
                  v-model:value="formValue.sex"
                  :options="getSexOptions"
                  placeholder="请选择性别"
                />
              </NFormItem>
            </NGridItem>

            <NGridItem>
              <NFormItem label="用户类型">
                <NSelect v-model:value="formValue.userType" :options="getUserTypeOptions" />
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
      </NCard>
    </NSpin>
  </div>
</template>

<script setup lang="ts">
import {
  NCard,
  NButton,
  NTag,
  NDivider,
  NSpin,
  NForm,
  NFormItem,
  NInput,
  NSelect,
  NGrid,
  NGridItem,
} from 'naive-ui'
import type { FormInst, FormRules } from 'naive-ui'
import type { User } from '/#/type/system/user'
import { updateUser, uploadUserAvatar, getUserAvatar } from '@/api/system/user'
import { SexEnum, UserTypeEnum, DictTypeEnum } from '@/enums'
import { useUserInfo, useDict } from '@/hooks'

const { getUserInfo, requestUserInfo } = useUserInfo()
const { createOptions, formatLabel } = useDict(
  DictTypeEnum.SYS_USER_SEX_ENUM,
  DictTypeEnum.SYS_USER_TYPE_ENUM
)

const pageLoading = ref(false)
const submitLoading = ref(false)
const isEditing = ref(false)
const formRef = ref<FormInst | null>(null)
const avatarInputRef = ref<HTMLInputElement | null>(null)
const avatarUrl = ref('')
const profileData = ref<User | null>(null)

const userInfo = computed(() => profileData.value || getUserInfo.value)

const getSexOptions = computed(() => createOptions(DictTypeEnum.SYS_USER_SEX_ENUM, true))

const getUserTypeOptions = computed(() => createOptions(DictTypeEnum.SYS_USER_TYPE_ENUM))

const formValue = reactive<Partial<User>>({
  id: undefined,
  userName: '',
  nickName: '',
  userType: UserTypeEnum.SYSTEM,
  email: '',
  phoneNumber: '',
  sex: SexEnum.MALE,
  remark: '',
})

const rules: FormRules = {
  nickName: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    { min: 2, max: 30, message: '用户昵称长度为 2-30 个字符', trigger: 'blur' },
  ],
  email: [{ type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }],
  phoneNumber: [{ pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }],
}

// 用户类型转文本：保留备用，当前未使用
// function getUserTypeText(type?: string): string {
//   if (type === UserTypeEnum.SYSTEM) return '系统用户'
//   if (type === UserTypeEnum.NORMAL) return '普通用户'
//   return '-'
// }

/** 加载头像 */
async function loadAvatar() {
  if (userInfo.value?.userName) {
    try {
      const blob = await getUserAvatar(userInfo.value?.userName)
      if (blob instanceof Blob && blob.size > 0) {
        if (avatarUrl.value) URL.revokeObjectURL(avatarUrl.value)
        avatarUrl.value = URL.createObjectURL(blob)
      }
    } catch {
      // 头像不存在时静默处理
    }
  }
}

/** 进入编辑模式 */
function enterEditMode() {
  if (!userInfo.value) return
  Object.assign(formValue, {
    id: userInfo.value.id,
    userName: userInfo.value.userName,
    nickName: userInfo.value.nickName,
    userType: userInfo.value.userType,
    email: userInfo.value.email,
    phoneNumber: userInfo.value.phoneNumber,
    sex: userInfo.value.sex,
    remark: userInfo.value.remark,
  })
  isEditing.value = true
}

/** 取消编辑 */
function cancelEdit() {
  isEditing.value = false
}

/** 提交表单 */
async function handleSubmit() {
  try {
    await formRef.value?.validate()
    submitLoading.value = true

    const { success } = await updateUser(formValue as User)
    debugger
    if (success) {
      window.$message?.success('保存成功')
      await requestUserInfo()
      isEditing.value = false
    } else {
      window.$message?.error('保存失败')
      submitLoading.value = false
      return
    }
  } catch (error) {
    if (error !== false) {
      console.error('保存失败:', error)
      window.$message?.error('保存失败')
    }
  } finally {
    submitLoading.value = false
  }
}

/** 点击头像 */
function handleAvatarClick() {
  if (!isEditing.value) return
  avatarInputRef.value?.click()
}

/** 头像文件变更 */
async function handleAvatarChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  if (file.size > 10 * 1024 * 1024) {
    window.$message?.error('头像文件大小不能超过 10MB')
    input.value = ''
    return
  }

  try {
    const res = (await uploadUserAvatar(file)) as { success?: boolean }
    if (res?.success) {
      window.$message?.success('头像上传成功')
      await loadAvatar()
    }
  } catch (error) {
    console.error('头像上传失败:', error)
    window.$message?.error('头像上传失败')
  } finally {
    input.value = ''
  }
}

onMounted(async () => {
  pageLoading.value = true
  try {
    if (!getUserInfo.value) {
      await requestUserInfo()
    }
    await loadAvatar()
  } finally {
    pageLoading.value = false
  }
})
</script>

<style scoped>
.profile-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.profile-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 24px;
}

.avatar-section {
  flex-shrink: 0;
}

.avatar-wrapper {
  position: relative;
  cursor: default;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  overflow: hidden;
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-wrapper:hover .avatar-overlay {
  opacity: 1;
}

.avatar-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.avatar-text {
  font-size: 36px;
  font-weight: 600;
  color: #fff;
}

.avatar-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  opacity: 0;
  transition: opacity 0.2s;
  cursor: pointer;
}

.user-summary {
  flex: 1;
  min-width: 0;
}

.user-name {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 600;
  color: var(--sv-text-color);
}

.user-meta {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.profile-actions {
  flex-shrink: 0;
  display: flex;
  gap: 8px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px 24px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-item.span-full {
  grid-column: 1 / -1;
}

.info-label {
  font-size: 13px;
  color: var(--sv-text-secondary);
}

.info-value {
  font-size: 15px;
  color: var(--sv-text-color);
}
</style>
