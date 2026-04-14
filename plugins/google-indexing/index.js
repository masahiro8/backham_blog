module.exports = {
  onSuccess: async ({ utils }) => {
    console.log('デプロイ成功 - Google Indexing APIを呼び出しています...');

    try {
      const response = await fetch(
        'https://blog.backham.me/.netlify/functions/submit-to-google',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      const data = await response.json();

      console.log('Google Indexing API呼び出し成功:');
      console.log(JSON.stringify(data, null, 2));

      if (data.summary) {
        console.log(`成功: ${data.summary.success}件`);
        console.log(`エラー: ${data.summary.error}件`);
      }
    } catch (error) {
      console.error('Google Indexing API呼び出しエラー:', error.message);
      // エラーでもビルドは失敗させない
    }
  }
};
