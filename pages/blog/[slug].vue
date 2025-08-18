<script setup>
import { posts } from '~/data/posts'
const route = useRoute()
definePageMeta({ layout: 'blog' })

const post = posts.find(p => p.slug === route.params.slug)
if (!post) {
  throw createError({ statusCode: 404, statusMessage: '記事が見つからないわ〜' })
}

useHead({ title: `${post.title} | nuxt-practice` })
</script>

<template>
  <article>
    <h1>{{ post.title }}</h1>
    <p>{{ post.body }}</p>
    <NuxtLink to="/blog">← 一覧へ戻る</NuxtLink>
  </article>
</template>