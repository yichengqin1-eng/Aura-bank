<template>
  <header class="topbar">
    <div class="greeting">
      <h1 v-html="title"></h1>
      <p>{{ subtitle }}</p>
    </div>
    <div class="topbar-actions">
      <div v-if="searchPlaceholder" class="search-box glass">
        <i class="fa-solid fa-search"></i>
        <input type="text" :placeholder="searchPlaceholder" />
      </div>
      <button class="icon-btn glass" type="button">
        <i class="fa-regular fa-bell"></i>
        <span v-if="showBadge" class="badge"></span>
      </button>
      <button class="icon-btn glass" type="button">
        <i class="fa-solid fa-headset"></i>
      </button>
    </div>
  </header>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  searchPlaceholder: { type: String, default: '' },
  showBadge: { type: Boolean, default: false },
});
</script>
