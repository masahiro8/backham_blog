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

```
draft: true
↓
draft: false
```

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
