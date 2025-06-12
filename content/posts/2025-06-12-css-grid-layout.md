---
type: post
title: "CSS Grid Layout"
description: "CSSグリッドレイアウトで要素をタイル状に並べて表示。"
slug: "css-grid-layout"
date: 2025-06-12T16:36:31+09:00
draft: false
categories: ["技術"]
images: ["/images/css-grid-layout_20250612.jpg"]
tags: ["CSS", "Grid Layout"]
---

タイル状に要素を画面に敷き詰めてレスポンシブ対応するため、CSS グリッドレイアウトについて調べてみました。

## CSS Grid Layout（グリッドレイアウト） とは

CSS を用いて 2 次元のレイアウトを構築するための機能です。格子状のマス目（グリッド）に要素を配置したり、結合したりすることで、様々なレイアウトが可能になります。

Flexbox は 1 次元（横または縦）のレイアウトに適しているのに対し、グリッドレイアウトは 2 次元のレイアウトに適しています。

### グリッドコンテナ

グリッドレイアウトを適用する親要素です。`display: grid;` または `display: inline-grid;` を指定することで、コンテナになります。

### グリッドアイテム

グリッドコンテナの子要素で、グリッドの各マス目に配置される要素です。

## タイル状のレイアウトを Grid Layout で作ってみる

まずは 2 行 4 列の格子状に並べてみました。

親要素 `.grid` に `display:grid;` にし、列の幅を指定します。

親要素側にレイアウトの指定をまとめて書けるので便利だなと思いました。

```CSS
/* グリッドコンテナ */
.grid {
  display: grid;
  /* 1列目から順番に1fr、1fr、1fr、1frの幅を指定 */
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 1rem;
  max-width: 1200px;
  margin: auto;
}
```

各列に個別に幅のサイズ指定が必要な場合は上記の書き方で良いですが、
`grid-template-columns: 1fr 1fr 1fr 1fr;` は 1fr を 4 回繰り返しているので以下のようにまとめて書くこともできます。

```
grid-template-columns: repeat(4, 1fr);
```

### サンプル

{{< codepen minaminami RNPyapz >}}

## タイル状のレイアウトをレスポンシブ対応する

メディアクエリを使用し、画面幅に応じて `grid-template-columns` を変更するようにしました。スマホ表示の際は 2 列になるようにしています。

```CSS
/* スマホ表示：画面幅が768px未満なら2列に */
@media (max-width: 767px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

ついでにタイルの縦横比固定、タイトルが 2 行を超えた場合は省略する、文字のサイズも画面幅に応じて可変にするなどの調整もしました。
グリッドレイアウトの話題とは別になるので今回はそちらの部分の説明については省きます。

画面の幅を広げたり縮めたりするとタイルの並び方、文字サイズが変わります。

### サンプル

{{< codepen minaminami ZYGoOqN >}}
