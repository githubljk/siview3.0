<template>
  <div class="login-container mosaic-bg flex items-center justify-center min-h-screen">
    <!-- 登录卡片 -->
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
        <p class="subtitle">IoT Device Management Platform</p>
      </div>

      <NForm
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-placement="left"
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

      <div class="login-tips">
        <p>默认账号：test2</p>
        <p>默认密码：A1111111</p>
      </div>
    </NCard>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { NCard, NForm, NFormItem, NInput, NButton } from 'naive-ui'
import type { FormInst, FormRules } from 'naive-ui'

// hooks
import { useUserInfo } from '@/hooks'

const router = useRouter()
const { login } = useUserInfo()

const formRef = ref<FormInst | null>(null)
const loading = ref(false)

const formData = reactive({
  username: 'test2',
  password: 'A1111111',
})

/**
 * 表单验证规则
 * - 用户名：必填，最小 3 个字符
 * - 密码：必填，最小 6 个字符
 */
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
 * 处理登录提交
 * 1. 验证表单
 * 2. 调用登录接口
 * 3. 成功后跳转仪表盘
 */
async function handleLogin() {
  try {
    await formRef.value?.validate()
    loading.value = true
    const response = await login(formData)
    if (response) {
      window.$message.destroyAll()
      window.$loading?.stop()
      window.$loadingBar.start()
      window.$message.success('登录成功，即将进入系统', {
        onAfterLeave: () => {
          // 登录成功后跳转到 dashboard，路由守卫会处理菜单加载和动态路由注册
          router.push('/')
        },
      })
    } else {
      window.$message.destroyAll()
      window.$message.error('登录失败')
    }

    loading.value = false
  } catch (error) {
    console.error('登录失败:', error)
  } finally {
    loading.value = false
  }
}
</script>
<style scoped>
.login-container {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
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
  margin-bottom: 32px;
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

.login-btn {
  margin-top: 24px;
}

.login-tips {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid rgba(148, 163, 184, 0.2);
  text-align: center;
}

.login-tips p {
  font-size: 12px;
  color: #64748b;
  margin: 4px 0;
}
</style>

<style>
:root.light .login-container {
  background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
}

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
</style>
