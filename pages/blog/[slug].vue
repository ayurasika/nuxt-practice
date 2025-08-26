<script setup lang="ts">
import { posts } from '~/data/posts'
const route = useRoute()
const router = useRouter()
definePageMeta({ layout: 'blog' })

// 現在の記事
const post = posts.find(p => p.slug === route.params.slug)
if (!post) {
  throw createError({ statusCode: 404, statusMessage: '記事が見つからないわ〜' })
}

// クエリから "name" を読む（なければ匿名さん）
const name = computed(() => String(route.query.name ?? '匿名さん'))

// 現在のインデックスを特定
const currentIndex = computed(() =>
  posts.findIndex(p => p.slug === route.params.slug)
)

// 前後の記事の slug を計算（なければ null）
const prevSlug = computed(() => {
  const i = currentIndex.value
  return i > 0 ? posts[i - 1].slug : null
})
const nextSlug = computed(() => {
  const i = currentIndex.value
  return i >= 0 && i < posts.length - 1 ? posts[i + 1].slug : null
})

// 遷移：前／次／一覧
function goPrev() {
  if (prevSlug.value) {
    router.push({ name: 'blog-slug', params: { slug: prevSlug.value } })
  }
}
function goNext() {
  if (nextSlug.value) {
    router.push({ name: 'blog-slug', params: { slug: nextSlug.value } })
  }
}
function goBack() {
  // クライアント限定の履歴戻り
  if (process.client) router.back()
}

// 同じページでクエリを書き換え
function setName(newName: string, mode: 'push' | 'replace' = 'push') {
  const q = { ...route.query, name: newName || undefined }
  // undefined はクエリから削除したいのでお掃除
  Object.keys(q).forEach(k => q[k] === undefined && delete q[k])
  const to = { path: route.path, query: q }
  mode === 'push' ? router.push(to) : router.replace(to)

}

// タイトル
useHead({ title: `${post.title} | nuxt-practice` })

console.log('現在のrouteオブジェクト:', route)
// route.queryが変化するのを監視する
watch(() => route.query, (newQuery, oldQuery) => {
  console.log('クエリが変化しました！')
  console.log('古いquery:', oldQuery)
  console.log('新しいquery:', newQuery)
})

</script>

<template>
  <article>
    <h1>{{ post.title }}</h1>
    <p>{{ post.body }}</p>

    <!-- ナビゲーション -->
    <div style="display:flex; gap:.5rem; flex-wrap:wrap; margin:.75rem 0;">
      <button :disabled="!prevSlug" @click="goPrev">← 前の記事</button>
      <NuxtLink to="/blog">一覧へ戻る（リンク）</NuxtLink>
      <button @click="goBack">履歴で戻る</button>
      <button :disabled="!nextSlug" @click="goNext">次の記事 →</button>
      <button disabled>押せないボタン</button>
    </div>

    <!-- クエリ操作デモ -->
    <div style="margin-top:1rem; display:flex; gap:.5rem; flex-wrap:wrap;">
      <p>名前は {{ name }} です</p>
      <button @click="setName('こころちゃん', 'push')">name=こころちゃん（push）</button>
      <button @click="setName('レオ', 'replace')">name=レオ（replace）</button>
      <button @click="setName('', 'push')">name削除</button>
    </div>
  </article>
</template>