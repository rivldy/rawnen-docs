---
title: "权限"
description: "Rawnen 索要哪些权限，以及每个权限为什么需要。"
---

一个管理机器人需要的权限，确实值得你多留个心眼。所以这一页把每个权限都讲清楚，而不是让你凭信任放行。一共九个，加起来就是邀请链接里的整数 `1374389627910`；下面每一行都写明了：没有它，哪个功能会停摆。

Administrator（管理员权限）不在其中，Manage Roles、Manage Channels、Mention Everyone、Manage Server，还有一切跟语音有关的东西，也都不在。这个机器人里没有任何东西会创建频道、改身份组、进语音，或者 ping 整个服务器。

## 机器人索要什么 {#what-the-bot-asks-for}

| 权限 | 它支撑什么 |
| --- | --- |
| **View Channel**（查看频道） | 底线。机器人看不见的频道，它管不了、记不了日志，也发不了投票。 |
| **Send Messages**（发送消息） | 普通的频道消息：modlog（管理日志频道）报告、对决投票，还有定时的动画帖子。斜杠命令的回复不需要它，因为 Discord 投递回复的方式不一样；但一个大家都能投票的投票，必须是一条真正的消息。 |
| **Send Messages in Threads**（在子区中发送消息） | 同样的事，发生在子区（thread）里。Discord 把它单独拆了出来，所以没有它，对决投票在文字频道能用，在子区里就拒绝。 |
| **Embed Links**（嵌入链接） | 报告和卡片都是 embed。没有这个权限，Discord 会收下消息、把卡片剥掉，看起来跟机器人什么都没发一模一样。 |
| **Read Message History**（读取消息历史） | `/purge` 得先拉取它要删的消息；一个重启之后才关闭的对决投票，得把自己的消息重新找回来；一条不在缓存里的已编辑消息，automod（自动管理）扫描之前也得重新拉取。 |
| **Manage Messages**（管理消息） | 删掉 automod 抓到的东西，以及 `/purge` 背后的批量删除。 |
| **Kick Members**（踢出成员） | `/kick`，只有 `/kick`。 |
| **Ban Members**（封禁成员） | `/ban` 和 `/unban`。解封还意味着先查一下封禁记录，这样当某人压根没被封过时，机器人能老实告诉你。 |
| **Timeout Members**（禁言成员） | `/timeout` 和 `/untimeout`，再加上某人反复撞同一条规则时的 automod 累进处罚。Discord 有些地方叫它 Moderate Members，有些地方叫 Timeout Members；它是一个权限。 |

Attach Files（附加文件）是故意缺席的。动漫答题确实会重新上传它的图片，而不是盗链，但那次上传搭的是命令回复本身，所以 Discord 不会索要频道权限。硬要的话，不过是多一样东西让你授权，而机器人拿它什么也不做。

## 机器人还会读消息文本 {#the-bot-also-reads-message-text}

权限不是全部的故事，而且这一部分比表格里大多数内容都重要。Rawnen 申请三个 gateway intent：服务器基本信息、服务器消息，还有**消息内容**。最后一个是特权 intent，它让 automod 能读到一条消息的实际文本，而不只是知道有一条消息到了。不读文本，就没办法抓钓鱼链接或脏话。

它不包括什么，值得说清楚。机器人没有申请私信 intent，所以它没在听你的私信；它也没有申请服务器成员 intent——命令点到谁，它才去查谁，而不是维护一份所有人的实时名单。automod 抓到的消息确实会被引用进你的 modlog，链接已经去活化，免得一个累坏的管理员凌晨两点手滑点上去。存了什么，[隐私政策](/zh/legal/privacy)里有写，不过那还是一份草稿。

## 频道覆盖设置依然说了算 {#channel-overrides-still-win}

在全服务器范围授予这九个权限，并不会把机器人硬塞进每个角落。如果你拒绝 Rawnen 进入某个频道或整个类别，它就不会在那里管理或发帖，也不会为此抱怨。

一条命令确实需要在频道里发东西时，它会先检查，并写明缺了什么，而不是悄悄失败：

- `/modlog set` 会拒绝一个机器人不能查看、不能发消息或不能嵌入链接的频道，并告诉你三者里缺的是哪个。
- `/animeconfig channel` 做同样的检查；定时帖子发之前还会再查一遍，因为权限在设置完之后还会变。
- 对决投票在查任何东西之前就先检查，免得你过两个菜单选好两部动画，最后只领到一个权限错误。

在机器人发不了帖的频道里，斜杠命令照样回答，因为命令回复不需要 Send Messages。这就是为什么一个锁死的频道还能查动画，却拒绝投票。

## 如果你只给其中一部分 {#if-you-grant-only-part-of-the-set}

这么做完全合理，机器人会沿着功能的边界降级，而不是整个坏掉。

- **只要动画和漫画：** View Channel、Send Messages、Send Messages in Threads、Embed Links 和 Read Message History，就够覆盖查询、发现、追番列表、动漫答题、对决投票和定时帖子。去掉那四个管理权限，Rawnen 就踢不了、封不了、禁不了言，也删不了任何东西。automod 还是会扫描并往 modlog 报告，所以如果你不想要那些报告，就用 `/modconfig automod toggle enabled:false` 把它关掉。
- **只要 automod，不要手动管理：** Manage Messages 和 Timeout Members 就够过滤器和累进处罚用了。Kick 和 Ban 可以一直关着。
- **只要报告，不要删除：** Manage Messages 留着给 `/purge`，改在 automod 阈值里设 `delete_offending:false`。modlog 条目随后会写明：消息是因为这个设置才留在原地的——这跟删除失败是两回事。

## 谁能跑什么 {#who-can-run-what}

机器人的权限和你的权限是两个问题。Rawnen 每次都会检查跑命令的人，而且它从不在选择器里藏命令，所以拒绝永远带着理由、私密地回来。

**配置只有 admin 能碰。** `/modlog`、`/modconfig` 和 `/animeconfig` 需要服务器所有者或 Administrator。管理员可以用管理命令本身；改谁算管理员、报告去哪里、什么东西定时发帖，这些留给 admin。

**管理命令索要对应的 Discord 权限。** `/kick` 要 Kick Members，`/ban` 和 `/unban` 要 Ban Members，`/warn`、`/history`、`/timeout` 和 `/untimeout` 要 Timeout Members，`/purge` 要 Manage Messages。所有者和 Administrator 全部通过。

这里有一条捷径，用之前值得弄明白。一个默认的 Discord Moderator 身份组，常常压根没有任何管理权限，所以 admin 可以用 `/modconfig add role:@Moderator` 把一个身份组加进白名单，而不是去改 Discord 权限。**白名单里的身份组能通过每一条管理命令，不是其中一部分**——没办法让某人只在警告上进白名单、封禁上不进。如果你需要那种拆分，就用 Discord 自己的权限，让白名单空着。

不管某人是怎么进来的，两道护栏都适用。管理员的最高身份组必须严格高于目标的，所以没人能横向或向上管理；服务器所有者和机器人自己，永远不是合法目标。

其他所有人拿到的是机器人的其余部分：动画和漫画查询、发现、季度与放送表、自己的追番列表和关注、动漫答题，还有对决投票。这些回答默认是私密的，所以日常使用不会拿机器人消息把频道填满。
