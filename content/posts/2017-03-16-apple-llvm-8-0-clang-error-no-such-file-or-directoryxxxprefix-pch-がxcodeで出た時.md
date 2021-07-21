---
title: 'Apple LLVM 8.0 clang: error: no such file or directory:xxx/Prefix.pch がxcodeで出た時'
author: david
type: post
date: 2017-03-16T10:35:30+00:00
url: /2017/03/16/apple-llvm-8-0-clang-error-no-such-file-or-directoryxxxprefix-pch-がxcodeで出た時/
categories:
  - 技術系
tags:
  - unity
  - xcode
  - 備忘録

---
`Apple LLVM 8.0 clang: error: no such file or directory:xxx/Prefix.pch` 

Unityでビルドするとたまに出る。Build settingのPrefix Headerを見るとClasses/Prefix.pchとなってるけど、実際には存在しないので、そういう時は他のUnityでビルドしたプロジェクトからコピペして対処すればOK