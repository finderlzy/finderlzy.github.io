---
title: "如何订阅claude（纯操作版）"
permalink: "subscribe-claude-quick"
description: "因为我发现有一些朋友还在看这篇老的教程，但是之前的链接已经失效了。于是找时间更新了一下，发布到博客上，然后让之前失效的链接重定向过来。"
created: 2026-12-26
modified: 2026-10-12
tags:
  - "claude"
  - "如何订阅claude"
aliases:
  - "writing/tech/subscribe-claude-quick/index"
  - "writing/blog/subscribe-claude-quick/index"
---
> 写于 2026-10-08
> 更新于 2026-12-26
> **Web版**： [Re：从零开始订阅claude](https://re0claude.us.ci/)
<iframe src="https://www.youtube-nocookie.com/embed/BcTUtYYheyA" title="如何订阅claude（ios）" style="width: 100%; aspect-ratio: 16 / 9; border: 0;" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>

## 前言
---
因为我发现有一些朋友还在看这篇老的教程，但是之前的链接已经失效了。于是找时间更新了一下，发布到博客上，然后让之前失效的链接重定向过来。

## 开始之前
---
>[!caution] 看之前先确认
>**前置条件**：会用代理（导入、切换节点）、一部 iPhone、一个 Gmail 邮箱。
>
>**成本**：服务器每月 9 美元，另外还有 claude 本身的订阅费，一共 29 美元。钱花了，也可能订阅失败、可能被封号，请先确认自己能承担这个风险。
>
>**推广链接**：文中的购买链接都是我的推广链接。通过它们购买，你的价格只会低，不会高，但同时我会拿到一点佣金。介意的话直接搜商家名字就行。
>
>**免责声明**
>- 本文只是记录个人的操作经历，仅供学习和技术交流，不构成任何建议。
>- 请遵守你所在地区的法律法规，自行判断相关操作是否合规，并自行承担由此产生的风险和后果。
>- 不要将文中的任何方法用于违法违规的用途。
>- 除了推广返佣，我和文中的商家没有其他关系。它们的稳定性、安全性和合规性，我无法保证。

**流程：** 一、准备住宅 IP → 二、配置代理软件 → 三、防泄漏 → 四、改时区 → 五、注册 claude → 六、订阅 → 七、订阅之后。

**每一步都做完再做下一步，全程开着住宅节点。** 视频只录了第一节和第六节，第二到五节照着文章做就行。

## 一、准备住宅 IP
---
这里只写我在用的方案：住宅IP服务器。**不要用机场节点。**

### 第 1 步：买服务器

前往[丽萨主机](https://lisahost.com/aff.php?aff=15037)注册账号并登录，邮箱随便填一个能用的就行，没有要求。
![[attachments/20261226_155435 1.png]]

登录之后，点击左侧菜单栏的产品服务，然后点击中间的「购买产品」，前往产品购买页。
![[attachments/Pasted image 20261226160713.png]]

这一家的产品页面丑是丑了点，但是线路针对国内有优化、客服回复速度较快以及48小时内都可以退货，所以我就推荐这家了。这些产品其实都大差不差，挑名字里有「**双ISP家宽住宅美国原生IP**」就可以了。
![[attachments/20261226_160417.png]]

进入到付款页面，首先要修改一下操作系统，改为「debian12」，然后就可以点击右边的「继续」去付款了。已经装成别的系统的，在商家后台把系统重装成 Debian 12；商家最高只有 Debian 11 的，选 Debian 11 也行，脚本会自动先升级到 Debian 12。
![[attachments/Pasted image 20261226161120.png]]

买完在商家控制台记下**服务器 IP** 、**端口**和 **root 密码**，这些信息不要暴露给其他人。还有就是，有的时候你买完商家不会帮你启动，你要自己启动。就在图片右边，那里有很多按钮，如果没有启动那里会有一个「开机」。
![[attachments/Pasted image 20261226161554.png]]

### 第 2 步：连上服务器，运行脚本

**用 SSH 连上服务器**：
1. 打开命令行：Windows 按 `Win + R` 输入 `cmd`；Mac 打开「终端」。
2. 输入下面的命令，`你的服务器IP` 换成真实 IP：
```bash
ssh -p 端口号 root@你的服务器IP
```
![[attachments/Pasted image 20261226163009.png]]

举个例子。假设端口号是38221，IP地址是152.32.213.55：
![[attachments/Pasted image 20261226163039.png]]

3. 问 `Are you sure...` 时输入 `yes`。
![[attachments/Pasted image 20261012190537.png]]

4. 出现 `password:` 时输入 root 密码（**屏幕不显示，正常**），回车。
![[attachments/Pasted image 20261012190559.png]]

5. 开头变成 `root@...:~#` 就连上了。
![[attachments/订阅claude-脚本-4-连上.jpg|640]]

**运行脚本**。粘贴这行命令，回车：
```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Finderlzy/reality-setup/v2.0.4/setup.sh)
```
![[attachments/订阅claude-脚本-5-粘贴命令.jpg|640]]

这个时候它会问一些问题，不用管，那些问题是给方案一的用户使用的。本文使用的是方案二，一路回车就可以了。
![[attachments/订阅claude-脚本-6-回答问题.jpg|640]]

等几分钟（弹出紫色/蓝色对话框就回车；Debian 11 的服务器会先自动升级到 Debian 12，要多等 5～15 分钟），看到 `节点自测 Reality：成功` 和 `节点自测 Hysteria2：成功`。
![[attachments/订阅claude-脚本-7-安装中.jpg|640]]

看到下面两行，说明节点已经装好：
```text
节点自测 Reality：成功
节点自测 Hysteria2：成功
```

请保存好：**主节点链接**以 `vless://` 开头，平时用这个，忘了可以运行 `cat /root/vless.txt` 查看；**备用节点链接**以 `hysteria2://` 开头，主节点连不上或很慢时换它，忘了就运行 `cat /root/hy2.txt`；还有安装完成时打印的**面板登录信息**。
![[attachments/订阅claude-脚本-8-自测成功.jpg|640]]


### 确认出口 IP

1. 开着代理打开 [ipinfo.io](https://ipinfo.io/what-is-my-ip)，最上面显示的就是你的出口 IP。类型是「住宅/ISP」就成功了。**复制这个 IP，记下所在地区**，第四节要用。
2. 把 IP 粘贴到 [scamalytics.com](https://scamalytics.com/) 查，风险分数低就行。不要用 ping0.cc。

## 二、配置代理软件
---
1. **电脑开 tun 模式**。以 v2rayN 为例：右键 → **以管理员身份运行** → 主界面底部打开「启用 Tun」。
2. **确认 claude 走代理**。不确定的话，用 claude 时直接开全局。
3. **手机**：Shadowrocket 这类软件打开就行，确认 claude 走的是你的节点。
4. **用 claude 时固定用这一个节点，不要换来换去。**

## 三、防泄漏
---
### 1. DNS

1. v2rayN → DNS 设置：国外域名用远程 DNS（`1.1.1.1` 或 `8.8.8.8`），并且通过代理查询。
2. v2rayN → 路由设置：「域名解析策略」选 `AsIs`。
3. 关掉浏览器的「安全 DNS」：
   - Chrome：设置 → 隐私和安全 → 安全 → 关闭「使用安全 DNS」。
   - Edge：设置 → 隐私、搜索和服务 → 关闭「使用安全 DNS」。

**检测**：打开 [browserleaks.com/dns](https://browserleaks.com/dns)，结果里不能有国内的 DNS（比如 China Telecom、China Unicom）。

### 2. WebRTC

- Chrome / Edge：装插件「WebRTC Control」；或者在 uBlock Origin 设置里勾选「防止 WebRTC 泄露本地 IP 地址」。
- Firefox：地址栏输入 `about:config`，把 `media.peerconnection.enabled` 改为 `false`。

**检测**：打开 [browserleaks.com/webrtc](https://browserleaks.com/webrtc)，「Public IP」只能是你的住宅 IP。

### 3. IPv6

检测网站上如果出现国内的 IPv6 地址，在电脑网卡设置里关掉 IPv6。

## 四、改时区
---
时区选 claude 支持的地区，比如台湾、新加坡；不确定就选住宅 IP 所在城市的时区。**中国大陆和香港不行。**

**电脑（Windows）**：设置 → 时间和语言 → 日期和时间 → 关闭「自动设置时区」 → 手动选时区。

**iPhone**：
1. 设置 → 隐私与安全性 → 定位服务 → 系统服务（滑到最底下）→ 关闭「设定时区」。
2. 设置 → 通用 → 日期与时间 → 关闭「自动设置」 → 手动选城市。

两步都要做。

## 五、注册 claude
---
1. 前面四节都做完、检测都通过，再注册。
2. 用 Google 账号注册。
3. 一个 IP 只注册一个账号。
4. **注册后先正常用几天**，最好用完免费额度、等它弹出升级提示，再订阅。

还没有 Gmail，或者想改 Google 账号的关联地区，看web版的[iOS 账号注册与订阅](https://re0claude.us.ci/iphone-subscription/)

## 六、订阅（iPhone）
---
安卓用户看web版的[账号注册与订阅全流程：安卓端](https://re0claude.us.ci/android-subscription/)

### 第 1 步：注册美区 Apple ID

已经有美区 Apple ID 的跳过。

1. 浏览器（手机、电脑都行）打开 appleid.apple.com → 点右上角箭头 →「创建你的 Apple 账户」。

![[attachments/订阅claude-AppleID-1-打开网址.jpg|262]]
![[attachments/订阅claude-AppleID-2-创建账户.jpg|262]]

2. 国家/地区选「**美国**」；姓名可以填拼音；生日要满 18 岁；邮箱用 Gmail；手机号可以用 +86。

![[attachments/订阅claude-AppleID-3-选择美国.jpg|262]]

3. 完成邮箱和手机验证。
4. 重新登录一次，确认地区是美国。付款方式不用填。

### 第 2 步：在 App Store 登录

1. 打开 **App Store（不是「设置」）** → 右上角头像 → 拉到最底部，退出原账号。
2. 登录美区 Apple ID。
3. 配置**账单寄送地址**，**付款方式不要动**，保持「无」：
   1. 右上角头像 → 你的名字 →「账单寄送地址」（「付款方式」应该显示「无」）。

![[attachments/订阅claude-AppleStore-1-账户设置.jpg|262]]

   2. 跳到「添加付款方式」页面，不用填，直接返回。

![[attachments/订阅claude-AppleStore-2-添加付款方式.jpg|262]]

   3. 返回后进入「管理付款方式」，点下面的「账单寄送地址」→ 右上角「编辑」，填地址并保存。地址填免税州的（比如俄勒冈州），要真实存在、格式正确，网上能搜到。

![[attachments/订阅claude-AppleStore-3-管理付款方式.jpg|262]]
![[attachments/订阅claude-AppleStore-4-账单寄送地址.jpg|262]]

4. 搜 Claude，认准开发者是 Anthropic，下载。
5. 设置 → 屏幕使用时间 → 内容与隐私访问限制 → iTunes 与 App Store 购买项目 → App 内购买项目 → 选「**允许**」。

### 第 3 步：买礼品卡充值

#### pockyt shop 购买
> [!caution] 2026-12-25
> 最近 pockyt shop 一直显示「缺货」，可以考虑去苹果官网购买，后文有介绍。

1. 手机浏览器搜索 pockyt shop，打开 [shop.pockyt.io](https://shop.pockyt.io)，点左上角「游客」。

![[attachments/订阅claude-pockyt-2-搜索结果.jpg|262]]
![[attachments/订阅claude-pockyt-3-游客.jpg|262]]

2. 登录页「其他登录方式」选支付宝，在支付宝里授权登录。

![[attachments/微信图片_20261007133655_1_2.jpg|262]]

3. 在支付宝里：「美国」→「App Store & iTunes」→ 输入面额 → 购买。**先买 2 美元**，到账了再买 5 美元，一点点加。显示「缺货」的话，等页面上写的恢复时间再买。

![[attachments/订阅claude-pockyt-6-选择礼品卡.jpg|262]]
![[attachments/订阅claude-pockyt-7-输入面额.jpg|262]]

4. 在「订单」里复制礼品卡号码 → App Store → 右上角头像 →「兑换代码」→ 填入号码。

![[attachments/订阅claude-兑换-1-礼品卡号码.jpg|262]]
![[attachments/订阅claude-兑换-2-兑换代码.jpg|262]]

5. 余额要比 claude app 里显示的订阅价格多一点。


#### 苹果官网购买

使用这个方法首先你需要有一张支持外币支付的卡，这里建议使用招商银行的万事达借记卡，b站有很多注册教程，这里不再赘述。

**首先要先打开这张卡的快捷支付**。打开招商银行 app ，点击你的银行卡，找到「快捷支付」，点击进去。

![招商银行快捷支付](https://re0claude.us.ci/_astro/%E6%8B%9B%E5%95%86%E9%93%B6%E8%A1%8C%E5%BF%AB%E6%8D%B7%E6%94%AF%E4%BB%98.Dq09NhCG_18vyeD.webp)

在快捷支付里面找到 「Apple Pay」 ，点击绑卡，根据指导步骤，把这张卡绑定到你的 Apple Pay 上。

**接下来是下载 Apple Store**。注意，这个不是「App Store」，而是「Apple Store」，两个软件是不一样的，具体可以看下面的图片。

![AppleStore与AppStore的区别](https://re0claude.us.ci/_astro/AppleStore%E4%B8%8EAppStore%E7%9A%84%E5%8C%BA%E5%88%AB.CV5GJc4x_Z3h1hs.webp)

**然后去修改 Apple Store 的地址**。进入 Apple Store ，点击右上角你的头像，下拉找到「设置」并点进去。继续下拉找到国家或地区，点进去切换到美国，也就是「United States」（或者叫「US」）。

**购买礼品卡**。回到 Apple Store 的主页，下方菜单栏点击「Products」。进来之后，在最上方的商品往右边找，最右边就是礼品卡了，也就是「Apple gift card」。
![AppleStore礼品卡入口](https://re0claude.us.ci/_astro/AppleStore%E7%A4%BC%E5%93%81%E5%8D%A1%E5%85%A5%E5%8F%A3.C5YhfZyt_zmHu.webp)

点进来再点「Buy」。

![AppleStore礼品卡购买页](https://re0claude.us.ci/_astro/AppleStore%E7%A4%BC%E5%93%81%E5%8D%A1%E8%B4%AD%E4%B9%B0%E9%A1%B5.CzoX_--Q_Z21elAE.webp)

接下来是选择如何送出，这里建议邮件，选择「Email」。

![礼品卡选择邮件发送](https://re0claude.us.ci/_astro/%E7%A4%BC%E5%93%81%E5%8D%A1%E9%80%89%E6%8B%A9%E9%82%AE%E4%BB%B6%E5%8F%91%E9%80%81.x8ycj2pK_sPT7n.webp)

然后随便选择一个卡面，填写金额。

![礼品卡选择面额](https://re0claude.us.ci/_astro/%E7%A4%BC%E5%93%81%E5%8D%A1%E9%80%89%E6%8B%A9%E9%9D%A2%E9%A2%9D.Cfpc_MaC_22pKHJ.webp)

下一步是填写邮件。「Recipient」是接收方，这里填写你的美区苹果账号，也就是你准备用来付款的账号；「Sender」保持默认即可。注意，这两个是可以一样的。

![礼品卡填写收件信息](https://re0claude.us.ci/_astro/%E7%A4%BC%E5%93%81%E5%8D%A1%E5%A1%AB%E5%86%99%E6%94%B6%E4%BB%B6%E4%BF%A1%E6%81%AF.0sxd99RR_ZAXBIy.webp)

写好之后，点击最下方的「Add to Bag」加入购物车。后续会让你填写账单地址，去网上搜一个免税州的地址就好了。

### 第 4 步：在 app 内订阅

1. 打开 Claude app，用 Google 账号登录你的 claude 账号。
2. 点升级 → 选方案 → 用 Apple ID 余额付款。
3. 订阅可以在 App Store → 右上角头像 →「订阅」里管理或取消。

提示「购买未完成」的，**不要反复重试**，看web版的[如果提示购买未完成](https://re0claude.us.ci/iphone-subscription/#%E5%9C%A8-app-%E5%86%85%E8%AE%A2%E9%98%85)。

## 七、订阅之后
---
- 刚开始少用，慢慢增加使用量。
- 一直用同一个节点、同一个住宅 IP。
- 不要在很多设备上登录，没走代理的设备上绝对不要登录。

## 致谢
---
为了这件事，我翻了很多很多教程，也从各位大佬的分享里学到了很多。可惜我记性不好，很多帮过我的人已经想不起名字了，真的很抱歉。下面是我还记得的几位：

X：水族馆刘老板（@leo_xiaolei）、不惑X nitama.de（@jaylenngx）
BiliBili：bili_33000000033（401651062）、归还你于人海（401864411）

也感谢所有我没能记住名字、但确实帮到我的人。

