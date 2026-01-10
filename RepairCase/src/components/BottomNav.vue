<template>
<nav class="bottom-nav fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm flex justify-around items-center shadow z-10 h-16 rounded-t-2xl border-t-2 border-gray-200">
    <a href="#" class="nav-item flex flex-col items-center text-xs" :class="currentTab === 'home' ? 'text-gray-900 font-bold' : 'text-gray-500'" @click.prevent="goTab('home')">
      <el-icon class="mb-1"><IepHouse /></el-icon>
      <span>首页</span>
    </a>
    <a href="#" class="nav-item flex flex-col items-center text-xs" :class="currentTab === 'add' ? 'text-gray-900 font-bold' : 'text-gray-500'" @click.prevent="goTab('add')">
      <el-icon class="mb-1"><IepCirclePlus /></el-icon>
      <span>新增</span>
    </a>
    <a href="#" class="nav-item flex flex-col items-center text-xs" :class="currentTab === 'profile' ? 'text-gray-900 font-bold' : 'text-gray-500'" @click.prevent="goTab('profile')">
      <el-icon class="mb-1"><IepUser /></el-icon>
      <span>个人中心</span>
    </a>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { House as IepHouse, CirclePlus as IepCirclePlus, User as IepUser } from '@element-plus/icons-vue'
const route = useRoute()
const router = useRouter()
const currentTab = computed(() => {
  if (route.name === 'home') return 'home'
  if (route.name === 'add') return 'add'
  if (route.name === 'profile') return 'profile'
  return ''
})
function goTab(tab) {
  if (tab === 'home') router.push('/')
  else if (tab === 'add') router.push('/add')
  else if (tab === 'profile') router.push('/profile')
}
</script> 