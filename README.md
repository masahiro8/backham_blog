https://gohugo.io/getting-started/quick-start/

# hugo セットアップ

hugo を入れる

`$ brew install hugo`

※留意:バージョンが"hugo_0.85.0"であることを確認して下さい。

- brew でのインストールが難しい場合は、curl でインストールできます。
- Bash(curl -L https://github.com/gohugoio/hugo/releases/download/v0.85.0/hugo_extended_0.85.0_macOS-64bit.tar.gz -o hugo_0.85.0.tar.gz)

backham_blog を pull
`https://bitbucket.org/backhamfrontend/backham_blog/src/master/`

# 記事追加

`$ cd hugoのルート`

レポジトリとりから最新を pull しておく。

md ファイル作成（hello-world 部分が URL のパスになる）

`$ hugo new posts/hello-world.md`

生成された markdown ファイルに記事を書く。

- 生成されるデフォルト md は `/archetypes/default.md` を編集

### リンク挿入

`[リンクテキスト](URL)`

### 画像挿入

`static/images` に画像保存して

`{{< figure src="/images/aaa.png" alt="" width="504" height="448" >}}`

### 画像タグ リンク付き

`{{< figure link="https://mahoumake.com/" src="/images/aaa.png" alt="" width="504" height="448" >}}`

### 記事ステータスを公開にする

```yaml
draft: true
↓
draft: false
```

### AIを活用して執筆した記事の場合

生成AIを活用して構成や執筆を行った記事の場合、Front Matterに以下のフラグを追加してください。

```yaml
ai_generated: true
```

※このフラグを設定すると、記事本文（Markdown）には何も記述しなくても、詳細ページの先頭と末尾に「AIを使用した旨と技術者検証済みであること」を示す免責事項の枠付き注釈が自動的に挿入されます。（一覧画面のサマリーテキストに余計な文字が抽出されるのを防ぐための仕様です）

## ローカルで確認

`$ hugo server`

# 公開

コミットして

`$ git push origin master`

# 初期設定

## テーマ追加

とりあえず mainroad というテーマを /themes に clone

`$ cd themes`

`$ git clone https://github.com/vimux/mainroad`

config.toml を編集

`theme = "mainroad"`

## その他の設定

`config.toml` にいろんな設定項目あります。

css は `/theme/使っているテーマdir/assets`
