---
title: "首次设置"
description: "从刚邀请进来，到机器人开始做点有用的事，最短的路。"
---

设置是按服务器分的，所以在一个地方配置 Rawnen，不会改变它在别处的任何行为。这一页上的所有事，都需要你是服务器所有者或 Administrator（管理员权限），整套做完也就几分钟。

记住，automod（自动管理）已经带着它的默认值在跑了。这正是 modlog（管理日志频道）排在最前面的原因：它决定了你拿到的是一个可以审计的机器人，还是一个把消息删进虚空的机器人。

## 1. 给它一个 modlog 频道 {#_1-give-it-a-modlog-channel}

建一个仅管理团队可见的文字频道，然后把机器人指向它：

```
/modlog set channel:#modlog
```

趁你还站在那儿，Rawnen 就会检查 View Channel（查看频道）、Send Messages（发送消息）和 Embed Links（嵌入链接），缺哪个就写明哪个，而不是先收下频道、以后再失败。如果它拒绝了，就修好机器人身份组的频道覆盖设置，再跑一次命令——这中间什么都没变。

这一步做完之前，手动管理干脆不运行。`/warn`、`/kick`、`/ban`、`/timeout`、`/purge` 和其余命令，都会回复说还没配置日志频道、没有采取任何行动。它不会退而求其次用你的系统频道，这是故意的：一个靠猜来决定封禁报告该去哪里的机器人，迟早会猜到一个公开的地方。

`/modlog show` 告诉你报告现在去哪里，`/modlog clear` 移除保存的频道，手动管理也就回到拒绝运行的状态。一条条目长什么样，看 [modlog](/zh/moderation/modlog)。

## 2. 决定谁算管理员 {#_2-decide-who-counts-as-a-moderator}

如果你的管理员已经握着 Discord 自己的权限——Kick Members、Ban Members、Timeout Members、Manage Messages——这里就没什么可做的。每条命令索要跟它对应的权限，所以你可以给某人禁言和警告，不给他封禁。

如果你的 Moderator 身份组是那种默认的、身上没有任何管理权限的，就改把这个身份组加进白名单：

```
/modconfig add role:@Moderator
```

`/modconfig list` 显示当前的白名单，`/modconfig remove role:@Moderator` 把一个身份组拿掉，`/modconfig clear` 把它清空。不过，[权限页](/zh/getting-started/permissions#who-can-run-what)上的警告请先读：白名单里的身份组能通过每一条管理命令，封禁也包括在内。想把这件事拆开，唯一的办法是 Discord 自己的权限。

顺手检查一下机器人自己的身份组坐在哪里。谁的最高身份组跟机器人的持平或在它之上，Discord 就不让 Rawnen 踢他、封他或禁他的言，automod 的累进处罚也会跳过这些人。

## 3. 趁 automod 还没吓到谁，先看它一眼 {#_3-look-at-automod-before-it-surprises-anyone}

先看看你的服务器里实际生效的是什么：

```
/modconfig automod show
```

它显示生效中的设置，默认值也包括在内，并标出哪些值是你的服务器覆盖过的。开箱状态下，automod 会删除并报告这些东西：

- **钓鱼和可疑链接**——短链接、去活化的链接、仿冒品牌的域名，还有可疑域名上的诱饵关键词。普通的 `discord.gg` 邀请没事，一个碰巧含有 “free” 的正当 URL 也没事。
- **脏话**，来自一份内置的英文词表，按整词匹配，能看穿加空格和形近字。
- **刷屏提及**，一条消息提及超过三个目标时。
- **消息刷屏**，某人在五秒内发超过五条消息时。

编辑过的消息也会被扫描，所以把一条旧消息改成钓鱼链接，绕不过去。24 小时内三次违规，会累进成一次 60 分钟的禁言，附一条 modlog 条目，外加一封私信给当事人，解释为什么。能管理服务器的人，这一切都豁免。

这些默认值适合一个想把明显脏东西清掉的小服务器。大多数服务器最先改的，是词表和提及上限。

**你自己的语言。** 内置词表只有英文，因为一份试图覆盖每种语言的默认词表，在它搞错的那些语言里，主要产出的是误报。词和短语一个一个加；它们只对你的服务器生效，叠在默认词表之上：

```
/modconfig automod words action:add word:kata kasar
/modconfig automod words action:remove word:goddamn
/modconfig automod words action:reset
```

重置会回到英文默认词表，把你的添加全扔掉，所以这一条要小心。

**阈值。** 只传你想动的那些值：

```
/modconfig automod thresholds max_mentions:5 escalation_timeout_minutes:15
```

其余选项是 `max_messages`、`spam_window_ms`、`profanity_threshold`、`escalation_threshold`、`escalation_window_hours` 和 `delete_offending`。最后一个值得知道：`delete_offending:false` 把 automod 变成一个报告员，而不是执法者。如果你想在它开始删任何东西之前，先看看它本来会抓到什么，头一周这么过是个好办法。

**豁免。** 一个发泄频道或一个可信的身份组，可以整个站在 automod 之外：

```
/modconfig automod allow action:add channel:#vent
/modconfig automod allow action:add role:@Regulars
```

子区（thread）继承它父频道的豁免。`/modconfig automod toggle enabled:false` 把整个东西在这个服务器里关掉，`/modconfig automod reset` 清除你做过的每一处按服务器覆盖。

要测试它，别用你自己的 admin 账号——你有豁免，所以什么都不会发生，你还会得出过滤器坏了的结论。用一个普通账号，在一个用完就扔的频道里，发一条带四个提及的消息，然后盯着 modlog 看。[Automod](/zh/moderation/automod) 那页会讲每个过滤器故意不做什么。

## 4. 可选：一个动画频道 {#_4-optional-an-anime-channel}

这里没有任何东西默认开着，光是设一个频道也不会启动任何帖子。不管你做不做这一步，查询、追番列表、动漫答题和对决投票都能用。

```
/animeconfig channel channel:#anime
/animeconfig timezone timezone:Asia/Jakarta
/animeconfig toggle feature:Follow notifications enabled:true
```

这个频道得是文字频道或公告频道，而且机器人能在里面查看、发送和嵌入。它有没有标年龄限制也重要，你设置时机器人会说清楚：成人作品不会进普通频道，在年龄限制频道里则可以出现，而且只在那里。

时区用 IANA 名称——`Asia/Jakarta`、`Europe/London`、`America/New_York`，或者 `UTC`。WIB、EST 这类缩写会被拒绝，因为它们没说清你指的是哪套夏令时规则。

然后把你真正想要的功能逐个打开：

- **关注通知**——每部被关注的作品，在它每周的日本放送时段到来时发一条帖子，并提及关注它的人。成员用 `/anime follow` 自己关注番剧，没人会收到私信。
- **季度汇总**——新季度最受关注的作品，在 1 月 1 日、4 月 1 日、7 月 1 日和 10 月 1 日发出；如果当时机器人正停机，就在随后一周内补上。`/season digest` 可以在你下定决心之前先预览。
- **每日推荐动画**——每天一部评分不错的挑选，不重复最近推过的。`/animeconfig daily-time hour:18 minute:30` 能挪动它落地的时间；如果今天的已经发了，新时间从明天开始。

季度汇总和每日帖子跟随你的服务器时区。关注通知则跟随每部番自己的放送时段，因为对它们来说，那是唯一说得通的时钟。

`/animeconfig show` 打印整份配置，包括机器人最近要是没法往频道发帖时的一条警告。`/animeconfig disable` 一口气停掉所有定时帖子，并忘掉这个频道。看[追番列表与提醒](/zh/anime-manga/watchlist-and-alerts)。

## 不做任何设置，你的成员能拿到什么 {#what-your-members-get-without-any-setup}

动画和漫画查询、发现、季度与放送表、个人追番列表、动漫答题和对决投票，从机器人加入的那一刻起就都能用。浏览类的回答默认是私密的，所以频道不会被别人的搜索填满；给一次查询加上 `share:true`，就是某人把结果发给大家看的办法。需要观众的东西——一轮答题、一次对决投票——是公开的，因为不公开它们就没意义了。

如果你想在宣布任何事之前先试一条命令，在一个安静的频道里跑 `/quiz character`，它展示出来的样子，比任何描述都清楚。
