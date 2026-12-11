---
title: What is Tagle
description: Tagle は、ブックマークに場所とタグを付けて保存し、どのページからでも b ひとつで探し出せる Chrome 拡張機能です
---

# What is Tagle

ブックマークに**場所**と**タグ**を付けて保存し、どのページからでも <kbd>b</kbd> ひとつで探し出す。Tagle はそのための Chrome 拡張機能です。
{: .lead}

## 保存する {#save}

ツールバーのアイコンを押して、フォルダとタグを打つだけ。

<div class="figure">
<div class="mock">
<div class="mock-row"><div class="mock-label"><span>フォルダ</span></div><div class="mock-field">dev/chrome</div></div>
<div class="mock-row"><div class="mock-label"><span>タグ</span></div><div class="mock-field is-focused">extension api</div></div>
<div class="mock-button">保存</div>
</div>
</div>

すると、いつもの Chrome のブックマークとしてこう残ります。

```text
dev / chrome / Chrome Extensions Docs #extension #api
```

フォルダは置き場所、タグはタイトルの末尾に付く目印です。

## 探す {#find}

どのページでも <kbd>b</kbd> を押すと、検索窓が開きます。数文字打って <kbd>Enter</kbd>。

<div class="figure">
<div class="mock mock-search">
<div class="mock-query"><img src="assets/tagle-icon.svg" alt="" width="18" height="18">chrome<span class="mock-caret"></span></div>
<ul class="mock-results">
<li class="is-selected"><span class="t"><mark>Chrome</mark> Extensions Docs #extension #api</span><span class="u">developer.chrome.com · dev/<mark>chrome</mark>/</span></li>
</ul>
</div>
</div>

マウスでブックマークバーをたどる必要は、もうありません。

## 大切にしていること {#principles}

**ただのブックマークのまま。** タグはタイトルの一部なので、Tagle を外しても消えず、Chrome の同期でほかの端末にも届きます。

**データはあなたの Chrome の中に。** 開発者のサーバはなく、データを集めることもありません。外へ出るのは、AI にタグの提案を頼んだときと、TagleQuickRef でページを覗いたときだけです。詳しくは[プライバシーポリシー](privacy-policy.md)へ。

## はじめよう {#next}

機能をひとつずつ見ていきましょう。→ [Tagle tutorial](tutorial.md)
