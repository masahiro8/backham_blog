https://gohugo.io/getting-started/quick-start/

# hugo セットアップ

hugo入れる

`$ brew install hugo`

backham_blogをpull
`https://bitbucket.org/backhamfrontend/backham_blog/src/master/`


# 記事追加
`$ cd hugoのルート`

レポジトリとりから最新をpullしておく。

mdファイル作成（hello-world部分がURLのパスになる）

`$ hugo new posts/hello-world.md`

生成されたmarkdownファイルに記事を書く。

- 生成されるデフォルトmdは `/archetypes/default.md` を編集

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

config.tomlを編集

`theme = "mainroad"`

## その他の設定

`config.toml` にいろんな設定項目あります。

cssは `/theme/使っているテーマdir/assets`


