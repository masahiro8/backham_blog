---
title: three.jsに.objを読み込む時のメモ
author: david
type: post
date: 2017-03-31T09:55:56+00:00
url: /2017/03/31/three-jsに-objを読み込む時のメモ/
categories:
  - 技術系
tags:
  - webgl
  - three.js

---
usemtl .mtlファイル名  
s off

にする。  
usemtlの名前が3Dソフトでつけてるマテリアル名になっていることがあるので、それをjs側で読み込む.mtl名に変えること。