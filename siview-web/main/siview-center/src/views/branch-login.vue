<template>
  <div class="login-container mosaic-bg flex items-center justify-center min-h-screen">
    <NCard class="login-card" :bordered="false">
      <div class="login-header">
        <div class="logo">
          <svg class="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
            />
          </svg>
        </div>
        <h1 class="title">物联网设备管理平台</h1>
        <p class="subtitle">分支登录</p>
      </div>

      <div class="branch-info">
        <p>应用标识：<span>{{ appKey }}</span></p>
        <p>分支标识：<span>{{ branchKey }}</span></p>
      </div>

      <NForm
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-placement="top"
        require-mark-placement="right-hanging"
      >
        <NFormItem path="username" label="用户名">
          <NInput
            v-model:value="formData.username"
            placeholder="请输入用户名"
            size="large"
            @keyup.enter="handleLogin"
          />
        </NFormItem>

        <NFormItem path="password" label="密码">
          <NInput
            v-model:value="formData.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            show-password-on="click"
            @keyup.enter="handleLogin"
          />
        </NFormItem>

        <div class="login-btn">
          <NButton type="primary" size="large" :loading="loading" block @click="handleLogin">
            登 录
          </NButton>
        </div>
      </NForm>
    </NCard>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { NCard, NForm, NFormItem, NInput, NButton } from 'naive-ui'
import type { FormInst, FormRules } from 'naive-ui'
import { useUserInfo } from '@/hooks'
import { prepareBranchEntry } from '@/plugins/micro-frontend/microAppService'
import { BASE_APP_ROUTE_PREFIX } from '@/router/constant'

const router = useRouter()
const route = useRoute()
const { branchLogin } = useUserInfo()

const appKey = computed(() => route.params.appKey as string)
const branchKey = computed(() => route.params.branchKey as string)

const formRef = ref<FormInst | null>(null)
const loading = ref(false)

const formData = reactive({
  username: 'test2',
  password: 'A1111111',
})

const rules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, message: '用户名至少 3 个字符', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 个字符', trigger: 'blur' },
  ],
}

/**
 * 分支登录：登录成功后设置 entry 覆盖，跳转子应用路径
 */
async function handleLogin() {
  try {
    await formRef.value?.validate()
    loading.value = true

    const ok = await branchLogin(formData, {
      appKey: appKey.value,
      branchKey: branchKey.value,
    })
    loading.value = false

    if (!ok) {
      window.$message.destroyAll()
      window.$message.error('分支登录失败')
      return
    }

    // 设置 entry 覆盖（按 branchKey 匹配分支 entry）
    const entryPrepared = await prepareBranchEntry(appKey.value, branchKey.value)
    if (!entryPrepared) {
      window.$message.error('应用或分支不存在，已跳转主页')
      router.replace(BASE_APP_ROUTE_PREFIX)
      return
    }

    window.$message.destroyAll()
    window.$message.success('登录成功')
    router.replace(`${BASE_APP_ROUTE_PREFIX}/${appKey.value}/`)
  } catch (error) {
    console.error('分支登录失败:', error)
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  position: relative;
  min-height: 100vh;
}

.login-card {
  width: 400px;
  max-width: 90vw;
  background: rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(56, 189, 248, 0.2);
  position: relative;
}

.login-header {
  text-align: center;
  margin-bottom: 24px;
}

.logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  color: white;
  margin-bottom: 16px;
}

.title {
  font-size: 24px;
  font-weight: 600;
  color: #f1f5f9;
  margin: 0 0 8px 0;
}

.subtitle {
  font-size: 14px;
  color: #94a3b8;
  margin: 0;
}

.branch-info {
  margin-bottom: 24px;
  padding: 12px 16px;
  border-radius: 8px;
  background: rgba(14, 165, 233, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.2);
}

.branch-info p {
  font-size: 13px;
  color: #cbd5e1;
  margin: 4px 0;
}

.branch-info span {
  color: #38bdf8;
  font-family: monospace;
}

.login-btn {
  margin-top: 24px;
}
</style>

<style>
:root.light .login-card {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(14, 165, 233, 0.2);
}

:root.light .title {
  color: #1e293b;
}

:root.light .subtitle {
  color: #64748b;
}

:root.light .branch-info {
  background: rgba(14, 165, 233, 0.05);
}

:root.light .branch-info p {
  color: #475569;
}

:root.light .branch-info span {
  color: #0284c7;
}
</style>
