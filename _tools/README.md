# ツール

## build-assets.js

サイトで読み込むJavaScriptとCSSを生成する(`pnpm run build`)

## embed.js

本文からincludeするサンプルコードを`Ch*/embed/`に生成する(`pnpm run embed`)

## lint-html.js

`index.html`の内部リンクと、本文に直接書かれたサンプルコードの構文をチェックする(`pnpm run lint-html`)

## build.sh

asciidoctorのhtmlラッパ

## build_pdf.sh

asciidoctor + fopubのラッパ

- fopub-config/custom-config.xml を使うときに書き換えてからビルドする
- pdf が書き出されたらfopubを元に戻す
- `custom-config.xml` のフォントの位置はワーキングディレクトリからの相対であることを利用
- `fonts` ディレクトリのフォントを使えるようにしてる

## cli-book-version.js

- package.jsonのバージョンを文字列で取るだけ
- asciidoctorの変数で渡してhtmlやpdfにバージョンを埋め込んでる

## deploy-gh-pages.sh

gh-pagesへコミット

## cli-inject-meta.js

preview-html用なのでもう使ってない

## cli-rel-to-abs.js

preview-html用なのでもう使ってない

## deploy-preview-html.sh

preview-htmlブランチにpush