# Market Impact Dashboard

6銘柄の株価、公式IR、関連イベント、保有資産を表示する静的ダッシュボードです。`public/` に画面と表示用のデータが入っています。

## ローカルで開く

リポジトリ直下で次のコマンドを実行し、ブラウザで `http://127.0.0.1:8000/` を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

## Cloudflare Pagesに公開する

Cloudflare PagesのDirect Uploadで `public/` フォルダをアップロードします。ビルドやAPIキーの設定は不要です。`public/data/` には公開時点のスナップショットが入っています。データを更新する場合は、このフォルダの公開用JSONを差し替えて再配信します。

公開中のダッシュボードは https://marketimpact.pages.dev/ です。
