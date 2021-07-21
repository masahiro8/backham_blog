---
title: '[VirtualBox][npm][webpack][Browsersync] windows10で突如Browser syncでExternalで接続できなくなった時の対処'
author: david
type: post
date: 2018-01-24T04:06:39+00:00
url: /2018/01/24/virtualboxnpmwebpackbrowsersync-windows10で突如browser-syncでexternalで接続できなくなった/
categories:
  - 技術系
tags:
  - npm

---
  * ネットワーク設定をプライベートにしているか
  * プライベートネットワークのファイアウォールを切っているか

このあたりをまずチェック。それでもダメで半日いろいろとやっててわかったのは、

## VirtualBoxのネットワーク設定で、環境設定＞ネットワーク＞ホストオンリーネットワークの中でアダプターがIPアドレス固定していると、browsersyncがそのIPアドレスでExternalを作る

なのでアダプターの設定を削除。

VirtualBox使うときにはまた追加しましょう。