<template>
  <div class="min-h-screen flex flex-col bg-gray-50 py-4 px-2">
    <!-- 返回栏 -->
    <div class="flex items-center h-12 mb-2">
      <button @click="goBack" class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition">
        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <span class="ml-2 text-lg font-bold">个人中心</span>
    </div>
    <!-- 头像与信息区 -->
    <div class="rounded-2xl shadow bg-white p-4 flex items-center mb-4">
      <div class="w-16 h-16 rounded-xl bg-gray-200 flex items-center justify-center text-3xl text-gray-400 mr-4">
        <!-- 头像，可替换为图片 -->
        <span>👤</span>
      </div>
      <div class="flex flex-col justify-center">
        <div class="text-lg font-bold text-gray-800">姓名</div>
        <div class="text-sm text-gray-500 mt-1">角色</div>
      </div>
    </div>
    <!-- 菜单区 -->
    <div class="rounded-2xl shadow bg-white p-2 flex flex-col gap-1">
      <div v-for="(item, i) in menuList" :key="i" class="flex items-center justify-between px-4 py-3 text-base text-gray-700 cursor-pointer hover:bg-gray-100 rounded-xl">
        <span>{{ item }}</span>
        <span class="text-gray-400 text-xl">&gt;</span>
      </div>
    </div>
  </div>
</template>

<script setup>

import { useRouter } from 'vue-router'
const menuList = ['xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx', 'xxxxxxxx']
const router = useRouter()
function goBack() {
  router.back()
}
</script> 