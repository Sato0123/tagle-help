---
title: Tagle tutorial
description: Tagle の機能を、保存する・探す・整理する・設定するの順に紹介するチュートリアル
---

# Tagle tutorial

Tagle の機能を、使う順にひとつずつ紹介します。
{: .lead}

> **Tagle はいま開発中です**
>
> Chrome ウェブストアにはまだ公開していないため、いまは次の手順で入れます。公開したら、ストアから入れられるようになります。
>
> 1. [Releases](https://github.com/Sato0123/Tagle/releases/latest) の zip をダウンロードして展開する
> 2. `chrome://extensions` を開き、右上の「デベロッパーモード」をオンにする
> 3. 「パッケージ化されていない拡張機能を読み込む」で、展開したフォルダを選ぶ
{: .pitfall}

## 保存する {#save}

### TagleTag {#tagletag}

ツールバーのアイコン
{: .where}

フォルダとタグを付けて、ページを保存します。

<div class="figure">
<div class="mock">
<div class="mock-row"><div class="mock-label"><span>フォルダ</span><span class="mock-new">new</span></div><div class="mock-field">dev/chrome</div></div>
<div class="mock-row"><div class="mock-label"><span>タグ</span></div><div class="mock-field is-focused">extension api</div></div>
<div class="mock-button">保存</div>
</div>
</div>

- **フォルダ**は `/` で区切ると階層になります
- **タグ**はスペースで区切ります。タイトルの末尾に `#extension #api` と付きます
- 打ちかけると、使ったことのあるフォルダとタグが出ます。<kbd>Tab</kbd> で確定
- まだ無いフォルダには緑の <span class="mock-new">new</span>。保存したときに作られます

### TagleUpdate {#tagleupdate}

保存済みのページでアイコン
{: .where}

保存したブックマークを直します。いまのフォルダとタグが入った状態で開くので、書き換えて保存するだけです。

- **変更する** … 場所とタグを付け替える
- **もう 1 件登録する** … 同じページを別の場所にも保存する
- **削除する** … このブックマークを消す

## 探す {#find}

### TagleSearch {#taglesearch}

どのページでも <kbd>b</kbd>
{: .where}

ページの上に検索窓が開きます。数文字打って <kbd>Enter</kbd> で開きます。

<div class="figure">
<div class="mock mock-search">
<div class="mock-query"><img src="assets/tagle-icon.svg" alt="" width="18" height="18">chrome<span class="mock-caret"></span></div>
<ul class="mock-results">
<li class="is-selected"><span class="t"><mark>Chrome</mark> Extensions Docs #extension #api</span><span class="u">developer.chrome.com · dev/<mark>chrome</mark>/</span></li>
<li><span class="t">Manifest V3 移行ガイド #<mark>chrome</mark></span><span class="u">zenn.dev · dev/</span></li>
</ul>
</div>
</div>

| <kbd>b</kbd> | いまのタブで開く |
| <kbd>Shift</kbd> + <kbd>B</kbd> | 新しいタブで開く |
| <kbd>↑</kbd> <kbd>↓</kbd> | 選ぶ |
| <kbd>Esc</kbd> | 閉じる |
{: .keys}

タイトル・URL・フォルダのどこに当たっても見つかります。スペースで区切ると、全部を含むものに絞れます。

### TagleQuickRef {#taglequickref}

検索窓で <kbd>Shift</kbd> + <kbd>Space</kbd>
{: .where}

開く前に、どんなページだったかを覗きます。窓が横に広がり、選んでいるページのタイトル・説明・画像が右に出ます。

<div class="figure">
<div class="mock mock-search mock-quickref">
<div class="mock-query"><img src="assets/tagle-icon.svg" alt="" width="18" height="18">chrome<span class="mock-caret"></span></div>
<div class="mock-split">
<ul class="mock-results">
<li class="is-selected"><span class="t"><mark>Chrome</mark> Extensions Docs</span><span class="u">developer.chrome.com</span></li>
<li><span class="t">Manifest V3 移行ガイド</span><span class="u">zenn.dev</span></li>
</ul>
<div class="mock-preview"><span class="mock-preview-image"></span><span class="t">Chrome Extensions</span><span class="u">Build, test and publish extensions for Chrome.</span></div>
</div>
</div>
</div>

<kbd>↑</kbd> <kbd>↓</kbd> で選び直すとプレビューも付いてきます。<kbd>Esc</kbd> で一覧に戻ります。

### TagleIgnore {#tagleignore}

タグに `ignore`
{: .where}

残しておきたいけれど、検索には出したくないもの。タグに `ignore` を付けると、TagleSearch の候補から外れます。ブックマーク自体は消えません。

## 整理する {#organize}

ここからの 3 つは、TagleSetting（下記）のページにあります。

### TagleSync {#taglesync}

TagleSetting
{: .where}

タイトルの末尾に `#タグ` が付いたブックマークを、タグの名前のフォルダへまとめて移します。実行する前に件数を確かめられ、移したものの控えは `sync_moved` フォルダに残ります。

### TagleAI {#tagleai}

TagleSetting ・ API キーが必要
{: .where}

タグの無いブックマークに、AI がタグを提案します（Gemini か Anthropic）。送る前に確認があり、提案を見て「適用」を押すまでブックマークは変わりません。

### TagleExport {#tagleexport}

TagleSetting
{: .where}

フォルダを 1 つ選んで、中のブックマークを Markdown に書き出します。ファイルに保存することも、コピーして貼ることもできます。

## 設定する {#settings}

### TagleSetting {#taglesetting}

ポップアップの「設定・管理」
{: .where}

設定と管理のページです。ここでは次のことができます。

- ページ上の Tagle を一時的に止める（ゲームなどで <kbd>b</kbd> がぶつかるとき）
- TagleQuickRef のキーを変える
- `ignore` 以外の無視するタグを足す
- TagleSync・TagleAI・TagleExport を使う
