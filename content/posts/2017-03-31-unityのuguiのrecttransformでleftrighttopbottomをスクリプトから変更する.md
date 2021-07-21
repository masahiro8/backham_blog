---
title: UnityのUGUIのRectTransformでleft,right,top,bottomをスクリプトから変更する
author: david
type: post
date: 2017-03-31T03:38:06+00:00
url: /2017/03/31/unityのuguiのrecttransformでleftrighttopbottomをスクリプトから変更する/
categories:
  - 技術系
tags:
  - unity

---
```
gameObject.GetComponent<RectTransform> ().offsetMin = new Vector2 (left,bottom);

gameObject.GetComponent<RectTransform> ().offsetMax = new Vector2 (right,top);

```