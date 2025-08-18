<!-- layouts/blog.vue -->
<template>
    <div class="blog-layout">
      <aside class="sidebar">
        <h2>ブログメニュー</h2>
        <ul>
          <li><NuxtLink to="/blog">一覧</NuxtLink></li>
          <li><NuxtLink to="/about">About</NuxtLink></li>
        </ul>
      </aside>
  
      <main class="content">
        <!-- ここにページの中身が入るわよ -->
        <slot />
      </main>
    </div>
  </template>
  
  <style scoped>
  .blog-layout {
    display: grid;
    grid-template-columns: 240px 1fr;
    gap: 16px;
    min-height: 100dvh;
    padding: 16px;
  }
  .sidebar {
    border: 1px solid #eee;
    padding: 12px;
    border-radius: 8px;
  }
  .content {
    padding: 4px;
  }
  </style>