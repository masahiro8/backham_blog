---
title: UnityでiOSのビルドをしてxcodeでアーカイブするときによくでるエラー
author: david
type: post
date: 2018-01-15T04:52:01+00:00
url: /2018/01/15/unityでiosのビルドをしてxcodeでアーカイブするときによ/
categories:
  - 技術系
tags:
  - unity
  - xcode

---
**その１**  

`.......MapFileParser.sh: Permission denied`

まんまパーミッションを変更する  

`chmod +x MapFileParser.sh</span>`

**その2**  

```
clang: error: no such file or directory: '......../Classes/Prefix.pch'
clang: error: no input files
```

どこか別のxcodeプロジェクトから同じファイルをコピペしてもってくる

あせることはない、コピペでいいんだぜ