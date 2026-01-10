<template>
  <div class="main-layout">
    <aside class="sidebar" :class="{ collapsed: appStore.sidebarCollapsed }">
      <div class="sidebar-header">
        <h1 class="logo">维修案例管理</h1>
      </div>
      <el-menu
        :default-active="activeMenu"
        :collapse="appStore.sidebarCollapsed"
        router
        class="sidebar-menu"
      >
        <el-menu-item index="/dashboard">
          <el-icon><DataAnalysis /></el-icon>
          <template #title>数据看板</template>
        </el-menu-item>
        <el-menu-item index="/machine-models">
          <el-icon><Setting /></el-icon>
          <template #title>机台型号管理</template>
        </el-menu-item>
        <el-menu-item index="/product-brands">
          <el-icon><Goods /></el-icon>
          <template #title>产品牌号管理</template>
        </el-menu-item>
        <el-menu-item index="/defect-categories">
          <el-icon><Warning /></el-icon>
          <template #title>缺陷特征管理</template>
        </el-menu-item>
        <el-menu-item index="/repair-cases">
          <el-icon><Document /></el-icon>
          <template #title>维修案例管理</template>
        </el-menu-item>
        <el-menu-item index="/defect-images">
          <el-icon><Picture /></el-icon>
          <template #title>缺陷图片管理</template>
        </el-menu-item>
        <el-menu-item index="/modifications">
          <el-icon><Clock /></el-icon>
          <template #title>修改记录管理</template>
        </el-menu-item>
      </el-menu>
    </aside>
    <div class="main-content">
      <header class="top-header">
        <div class="header-left">
          <el-button
            :icon="appStore.sidebarCollapsed ? Expand : Fold"
            @click="appStore.toggleSidebar"
          />
        </div>
        <div class="header-right">
          <el-dropdown @command="handleCommand">
            <span class="user-info">
              <el-icon><User /></el-icon>
              {{ authStore.user?.username || '管理员' }}
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'
import {
  DataAnalysis,
  Setting,
  Goods,
  Warning,
  Document,
  Picture,
  Clock,
  User,
  Expand,
  Fold
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const appStore = useAppStore()

const activeMenu = computed(() => route.path)

const handleCommand = (command) => {
  if (command === 'logout') {
    authStore.logout()
    ElMessage.success('退出登录成功')
    router.push('/login')
  }
}
</script>

<style scoped>
.main-layout {
  display: flex;
  height: 100vh;
}

.sidebar {
  width: 240px;
  background: #ffffff;
  border-right: 1px solid #e5e7eb;
  transition: width 0.3s;
}

.sidebar.collapsed {
  width: 64px;
}

.sidebar-header {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #e5e7eb;
}

.logo {
  font-size: 18px;
  font-weight: 600;
  color: #10b981;
  margin: 0;
}

.sidebar-menu {
  border: none;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.top-header {
  height: 60px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #1f2937;
}

.content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}
</style>
