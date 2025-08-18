<script setup>
definePageMeta({
  layout: 'blog' // ← ココ！このページは blog レイアウトを使う
})
import { posts } from '~/data/posts'
</script>

<template>
  <div>
    <h1>ブログ一覧</h1>
    <ul>
      <li v-for="post in posts" :key="post.slug">
        <NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>