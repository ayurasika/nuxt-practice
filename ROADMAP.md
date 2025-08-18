# Nuxt4移行ロードマップ（理解＋調整版）

## 🎯 最終ゴール
- AIが生成したコードを読んで「何してるか説明できる」  
- バグが出たら原因を推測して直せる  
- Vue2コードをNuxt4用にリライトして**意味が分かる状態**に持っていける  

---

## フェーズ1：基礎の“読む力”育成（1週間）
- Vue2とVue3の違いざっくり把握
- Nuxtのディレクトリ構造を再確認
- 練習：AIに`ref, computed, useRoute, useAsyncData`のサンプルを書かせて説明
✅ DoD: `useAsyncData` や `useHead` を見て口で説明できる  

## フェーズ2：骨格をNuxt4に置き換える（1〜2週間）
- layouts/default.vue をリライト
- Sidebar / Header / Footer を設置
- モーダル制御をPinia化
✅ DoD: トップページとモーダルが動作し、Piniaの役割を説明できる  

## フェーズ3：データ取得をNuxt4流に（2〜3週間）
- asyncData → useAsyncData へ移行
- server/api 経由でmicroCMS呼び出し
- runtimeConfigでキーを隠す理由を理解
✅ DoD: APIコードを読んで「ここでSSR」「ここでキー隠してる」と説明できる  

## フェーズ4：検索・タグ・SEO・仕上げ（2週間）
- 検索フォームでクエリ→再fetch
- useHeadで記事ごとにOGP/meta設定
- 画像最適化と軽いテスト導入
✅ DoD: 検索〜詳細ページの流れが動き、OGPが正しく出力される  

## フェーズ5：既存コードのリライト練習（継続）
- Vue2ページをAIでリライト
- 自分は「ここはrefに変わった」「これはPinia化」と解説
✅ DoD: リライトコードを人に説明できる  