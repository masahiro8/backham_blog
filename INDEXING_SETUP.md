# Google Indexing API セットアップガイド

このドキュメントは、ブログの新規記事を自動的にGoogle Search Consoleに登録するための設定を説明します。

## 概要

新しい記事を公開すると、Google Indexing APIを通じて自動的にGoogleに通知され、手動登録が不要になります。

## セットアップ済みの項目

- ✅ サイトマップ設定（config.toml）
- ✅ robots.txt
- ✅ Netlify関数（`netlify/functions/submit-to-google.js`）
- ✅ GitHub Actions ワークフロー（オプション）
- ✅ 手動実行スクリプト

## 必要な設定

### 1. Google Cloud Platform の設定

1. [Google Cloud Console](https://console.cloud.google.com/) でプロジェクトを作成
2. Web Search Indexing API を有効化
3. サービスアカウントを作成してJSONキーをダウンロード
4. [Google Search Console](https://search.google.com/search-console) でサービスアカウントのメールアドレスをオーナーとして追加

### 2. Netlify 環境変数の設定

Netlifyのダッシュボードで以下の環境変数を設定：

- `GOOGLE_PROJECT_ID`
- `GOOGLE_PRIVATE_KEY_ID`
- `GOOGLE_PRIVATE_KEY`（改行を`\n`として入力）
- `GOOGLE_CLIENT_EMAIL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CERT_URL`

### 3. デプロイ

```bash
# 依存関係をインストール
npm install

# Gitにコミット
git add .
git commit -m "feat: Google Indexing API統合を追加"
git push origin master
```

## 使い方

### 方法A: 自動実行（GitHub Actions）

`content/`ディレクトリに変更をpushすると、GitHub Actionsが自動的に：
1. Netlifyにデプロイ
2. デプロイ完了を待機（60秒）
3. Google Indexing APIを呼び出し

### 方法B: 手動実行

記事を公開した後、以下のスクリプトを実行：

```bash
./scripts/trigger-indexing.sh
```

または、直接curlで実行：

```bash
curl -X POST https://blog.backham.me/.netlify/functions/submit-to-google
```

## 動作確認

1. 新しい記事を公開してデプロイ
2. スクリプトを実行
3. レスポンスで成功したURLを確認
4. [Google Search Console](https://search.google.com/search-console) でURL検査ツールを使ってインデックス状態を確認

## トラブルシューティング

### 「Access denied」エラー

- サービスアカウントがSearch Consoleでオーナー権限を持っているか確認
- 環境変数が正しく設定されているか確認

### 「Invalid credentials」エラー

- `GOOGLE_PRIVATE_KEY`の改行が正しく`\n`に置き換えられているか確認
- 環境変数の値にスペースが含まれていないか確認

### 関数がタイムアウトする

- サイトマップのURL数を減らす（現在は最新10件のみ送信）
- Netlify関数のタイムアウト設定を確認

## 制限事項

- Google Indexing APIは1日あたり200リクエストまで
- 現在の設定では最新10件のURLのみ送信
- インデックス登録には数時間〜数日かかる場合があります

## 参考リンク

- [Google Indexing API ドキュメント](https://developers.google.com/search/apis/indexing-api/v3/quickstart)
- [Netlify Functions](https://docs.netlify.com/functions/overview/)
- [Hugo Sitemap](https://gohugo.io/templates/sitemap-template/)
