#!/bin/bash

# Netlify関数のURLを設定
FUNCTION_URL="https://blog.backham.me/.netlify/functions/submit-to-google"

echo "Google Indexing APIを呼び出しています..."
echo "URL: $FUNCTION_URL"
echo ""

# 関数を呼び出し
response=$(curl -s -X POST "$FUNCTION_URL")

# 結果を表示
echo "$response" | jq '.' 2>/dev/null || echo "$response"

echo ""
echo "完了しました！"
