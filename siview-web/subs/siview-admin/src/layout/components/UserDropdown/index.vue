<template>
  <NDropdown :options="menuOptions" @select="handleMenuSelect">
    <div class="user-dropdown">
      <div class="user-avatar">
        <img v-if="avatarUrl" :src="avatarUrl" alt="avatar" class="user-avatar-img" />
        <span v-else class="user-avatar-text">
          {{ currentUser?.nickName?.charAt(0)?.toUpperCase() || 'U' }}
        </span>
      </div>
      <span class="user-name">{{ currentUser?.nickName || '用户' }}</span>
    </div>
  </NDropdown>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { NDropdown } from 'naive-ui'
import { useUserInfo } from '@/hooks'
import { useSubAppInfoStoreWithOut } from '@/store/modules/subAppInfo'

const { getUserInfo, ensureUserInfo, logout } = useUserInfo()
const subAppInfoStore = useSubAppInfoStoreWithOut()

/** 当前显示的用户信息（兼容基座下发和本地获取） */
const currentUser = computed(() => getUserInfo.value || subAppInfoStore.getUserInfo)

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

/** 下拉菜单选项 */
const menuOptions = [
  { label: '个人中心', key: 'profile' },
  { type: 'divider', key: 'd1' },
  { label: '退出登录', key: 'logout' },
]

/** 菜单点击处理 */
function handleMenuSelect(key: string) {
  if (key === 'logout') {
    window.$dialog?.info({
      title: '提示',
      content: '您确定要退出登录吗？',
      positiveText: '确定',
      negativeText: '取消',
      onPositiveClick: () => logout(),
    })
  } else if (key === 'profile') {
    const goToProfile = subAppInfoStore.getGoToProfile
    if (goToProfile) {
      goToProfile()
    } else {
      console.warn('[子应用] 未获取到跳转个人中心的钩子函数')
    }
  }
}

onMounted(async () => {
  await ensureUserInfo()
})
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
  background: rgba(0, 0, 0, 0.05);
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
  color: #374151;
  font-size: 14px;
}
</style>
