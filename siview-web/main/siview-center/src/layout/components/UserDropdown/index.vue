<template>
  <NDropdown :options="menuOptions" @select="handleMenuSelect">
    <div class="user-dropdown">
      <div class="user-avatar">
        <img v-if="avatarUrl" :src="avatarUrl" alt="avatar" class="user-avatar-img" />
        <span v-else class="user-avatar-text">
          {{ getUserInfo?.nickName?.charAt(0)?.toUpperCase() || 'U' }}
        </span>
      </div>
      <span class="user-name">{{ getUserInfo?.nickName || '用户' }}</span>
    </div>
  </NDropdown>
</template>

<script setup lang="ts">
// import { ref, onMounted } from 'vue'
import { NDropdown } from 'naive-ui'
import { useRouter } from 'vue-router'
import { useUserInfo } from '@/hooks'
import { SYSTEM_MANAGE_ENTRY_ROUTE } from '@/router/constant'
import { buildBaseAppPath } from '@/utils/router-helper'
import { BaseAppRoute } from '@/router/constant'
const router = useRouter()
const { getUserInfo, logout } = useUserInfo()

// const avatarUrl = ref('')

/** 下拉菜单选项 */
const menuOptions = [
  { label: '个人中心', key: 'profile' },
  { label: '系统设置', key: 'settings' },
  { type: 'divider', key: 'd1' },
  { label: '退出登录', key: 'logout' },
]

/** 菜单点击处理 */
function handleMenuSelect(key: string) {
  console.warn(key)
  if (key === 'logout') {
    window.$dialog?.info({
      title: '提示',
      content: '您确定要退出登录吗？',
      positiveText: '确定',
      negativeText: '取消',
      onPositiveClick: () => logout(),
    })
  } else if (key === 'profile') {
    router.push(buildBaseAppPath(BaseAppRoute.PROFILE))
  } else if (key === 'settings') {
    router.push(SYSTEM_MANAGE_ENTRY_ROUTE)
  }
}

const avatarUrl = computed(() => {
  try {
    const blob = getUserInfo.value?.avatar
    if (blob instanceof Blob && blob.size > 0) {
      if (avatarUrl.value) URL.revokeObjectURL(avatarUrl.value)
      return URL.createObjectURL(blob)
    }
  } catch {
    return undefined
  }
})

// onMounted(() => loadAvatar())
</script>

<style scoped>
.user-dropdown {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background 0.2s;
}

.user-dropdown:hover {
  /* 与顶部栏图标按钮(NButton quaternary)的悬浮底色保持一致 */
  background: rgba(255, 255, 255, 0.12);
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.user-avatar-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.user-avatar-text {
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  line-height: 1;
}

.user-name {
  color: var(--text-color);
  font-size: 14px;
}
</style>
