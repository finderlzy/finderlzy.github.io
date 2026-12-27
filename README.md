# finderlzy's blog

我的博客，一个基于 [Quartz](https://github.com/jackyzha0/quartz) v5 生成的静态网站：<https://finderlzy.github.io>

My blog, a static site generated with [Quartz](https://github.com/jackyzha0/quartz) v5: <https://finderlzy.github.io>

## 访问统计

部署后直接打开 `https://finderlzy.github.io/stats/`，登录统计服务查看数据。这个入口不在博客导航和内容索引中，入口地址本身是公开的。请保持统计面板为私有。

在 [GoatCounter](https://www.goatcounter.com/signup) 注册时，Site domain 填 `finderlzy.github.io`。将 Account name 填入 `quartz.config.yaml` 的 `configuration.analytics.websiteId`，无需填写密码或 API 密钥。留空会停用统计和入口。

部署后，用未登录 GoatCounter 的浏览器打开博客并点击一篇文章，在面板中检查两个页面的访问记录。本地预览和统计入口不会计入访问量。
