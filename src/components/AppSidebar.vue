<template>
  <aside class="sidebar glass">
    <div class="logo">
      <div class="logo-icon"><i class="fa-solid fa-crown"></i></div>
      <h2>Aura <span>Bank</span></h2>
    </div>

    <nav class="nav-menu">
      <template v-for="item in navItems" :key="item.label">
        <RouterLink v-if="!item.disabled" :to="item.route" class="nav-item" active-class="active">
          <i :class="item.icon"></i>
          <span>{{ item.label }}</span>
        </RouterLink>
        <a v-else href="#" class="nav-item" @click.prevent>
          <i :class="item.icon"></i>
          <span>{{ item.label }}</span>
        </a>
      </template>
    </nav>

    <div class="sidebar-bottom">
      <a href="#" class="nav-item" @click.prevent>
        <i class="fa-solid fa-gear"></i>
        <span>设置中心</span>
      </a>
      <div class="user-profile">
        <img
          src="https://ui-avatars.com/api/?name=V+I&background=DA291C&color=fff&rounded=true"
          alt="用户头像"
        />
        <div class="user-info">
          <p class="user-name">裴先生 (VIP)</p>
          <p class="user-tier">私人银行客户</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { navItems } from '../data/appData';
</script>
