const { google } = require('googleapis');
const { parseStringPromise } = require('xml2js');

// Google Indexing APIのスコープ
const SCOPES = ['https://www.googleapis.com/auth/indexing'];

// Netlify関数のハンドラー
exports.handler = async function(event, context) {
  try {
    console.log('Google Indexing API処理を開始します...');

    // 環境変数からサービスアカウントの情報を取得
    const credentials = {
      type: 'service_account',
      project_id: process.env.GOOGLE_PROJECT_ID,
      private_key_id: process.env.GOOGLE_PRIVATE_KEY_ID,
      private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      client_id: process.env.GOOGLE_CLIENT_ID,
      auth_uri: 'https://accounts.google.com/o/oauth2/auth',
      token_uri: 'https://oauth2.googleapis.com/token',
      auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs',
      client_x509_cert_url: process.env.GOOGLE_CERT_URL
    };

    // JWTクライアントの作成
    const jwtClient = new google.auth.JWT(
      credentials.client_email,
      null,
      credentials.private_key,
      SCOPES,
      null
    );

    // 認証
    await jwtClient.authorize();
    console.log('Google認証が完了しました');

    // サイトマップからURLを取得
    const sitemapUrl = 'https://blog.backham.me/sitemap.xml';
    const response = await fetch(sitemapUrl);
    const sitemapText = await response.text();
    const sitemap = await parseStringPromise(sitemapText);

    // URLを抽出（最新の10件のみ送信）
    const urls = sitemap.urlset.url
      .map(entry => entry.loc[0])
      .filter(url => url.includes('/posts/') || url.includes('/post/'))
      .slice(0, 10);

    console.log(`${urls.length}件のURLをGoogleに送信します`);

    // 各URLをGoogle Indexing APIに送信
    const results = [];
    for (const url of urls) {
      try {
        const res = await fetch(
          'https://indexing.googleapis.com/v3/urlNotifications:publish',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${jwtClient.credentials.access_token}`
            },
            body: JSON.stringify({
              url: url,
              type: 'URL_UPDATED'
            })
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(JSON.stringify(data));
        }

        results.push({ url, status: 'success', data });
        console.log(`成功: ${url}`);
      } catch (error) {
        console.error(`エラー: ${url}`, error.message);
        results.push({
          url,
          status: 'error',
          error: error.message
        });
      }
    }

    // 結果を返す
    return {
      statusCode: 200,
      body: JSON.stringify({
        message: 'Google Indexing API処理が完了しました',
        results: results,
        summary: {
          total: urls.length,
          success: results.filter(r => r.status === 'success').length,
          error: results.filter(r => r.status === 'error').length
        }
      }, null, 2)
    };

  } catch (error) {
    console.error('エラーが発生しました:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Internal Server Error',
        message: error.message,
        stack: error.stack
      })
    };
  }
};
