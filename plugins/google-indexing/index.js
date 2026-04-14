module.exports = {
  onSuccess: async ({ utils }) => {
    const axios = require('axios');

    console.log('デプロイ成功 - Google Indexing APIを呼び出しています...');

    try {
      const response = await axios.post(
        'https://blog.backham.me/.netlify/functions/submit-to-google',
        {},
        { timeout: 60000 }
      );

      console.log('Google Indexing API呼び出し成功:');
      console.log(JSON.stringify(response.data, null, 2));

      if (response.data.summary) {
        console.log(`成功: ${response.data.summary.success}件`);
        console.log(`エラー: ${response.data.summary.error}件`);
      }
    } catch (error) {
      console.error('Google Indexing API呼び出しエラー:', error.message);
      // エラーでもビルドは失敗させない
    }
  }
};
