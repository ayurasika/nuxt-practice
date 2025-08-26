<!-- layouts/default.vue -->
<template>
  <div class="site">
    <header class="site-header">
      <nav class="nav">
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/about">About</NuxtLink>
        <NuxtLink to="/blog">Blog</NuxtLink>
      </nav>
      <div v-if="loggedIn">
        <button @click="logout">ログアウト</button>
      </div>
    </header>

    <main class="site-main">
      <!-- ここに各ページの中身が差し込まれる -->
      <slot />
    </main>

    <footer class="site-footer">
      © 2025 nuxt-practice
    </footer>
  </div>
</template>

<style scoped>
.site { min-height: 100dvh; display: grid; grid-template-rows: auto 1fr auto; }
.site-header, .site-footer { padding: 12px 16px; border-block: 1px solid #eee; }
.nav { display: flex; gap: 12px; }
.site-main { padding: 20px 16px; }

/* NuxtLink のアクティブ表示（自動でclassが付くわよ） */
.router-link-active { text-decoration: underline; }
</style>
