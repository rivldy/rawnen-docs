import type { LandingStrings } from './en'

export const zh: LandingStrings = {
  hero: {
    eyebrow: 'Discord 机器人 · 管理 + 动漫',
    line1: '封人之前，',
    line2: '先记一笔。',
    sub: `Rawnen 一个机器人管两件事：服务器管理，和大家的追番习惯。Automod（自动管理）会把抓到的内容原文引出来，链接已去活化；它拒绝执行时，会说清缺的是哪个权限；查动画默认只回给你一个人，直到你让它分享。`,
    primary: '快速开始',
    secondary: 'Automod 怎么工作',
    note: `机器人还没公开，所以没有邀请链接可点`,
    alt: '像素画：夜里的一间 warung 小吃摊，亮着灯的木摊位上放着一碗冒热气的面，柜台上睡着一只猫，挂着灯笼，后面有火车经过。',
  },
  stats: [
    { value: '4', label: `条 automod 规则，就这些。没有大写字母过滤，也不猜你的意图。` },
    { value: '9', label: `邀请里要的权限。Administrator（管理员权限）不在里面，Manage Roles（管理身份组）也不在。` },
    { value: '23', label: '条斜杠命令，涵盖管理、查询、追番和游戏。没有前缀，不会跟谁撞上。' },
    { value: '60', suffix: '秒', label: '一轮动漫答题。够你读完简介，又短得还像个游戏。' },
  ],
  temperament: {
    eyebrow: '它的脾气',
    h2: '一条规则，能解释大半。',
    sub: `Rawnen 宁可把话说清地拒绝，也不去没人看着的地方动手。`,
    principles: [
      { label: '服务器管理', html: `<strong>没记录，就没动作。</strong>admin 没选好 modlog（管理日志频道）之前，管理命令一律拒绝运行——日志悄悄落进公开频道，比逼你先选一个频道糟糕得多。Automod 会把抓到的内容原文引出来，链接已去活化，点不了，凌晨两点困得不行的管理员也不会手滑点开报告里那条钓鱼链接。机器人做不到某件事时，它会直接说清缺哪个权限，而不是在没人看得见的地方失败。` },
      { label: '动画与漫画', html: `<strong>同一个本能，方向反过来。</strong>查询默认私密回复，频道不会塞满别人的搜索结果；想让大家都看到，就用 <code>share:true</code> 明说。标题有歧义时它给菜单，不靠猜；成人内容看 Discord 给频道打的年龄限制标记；定时帖子在 admin 选好频道并打开之前，一条都不会发。` },
    ],
  },
  features: {
    eyebrow: "机器人里有什么",
    h2: '两份工作，一套规矩。',
    sub: `下面每个功能都按实际运行的代码写，包括它故意不做的部分。`,
    cards: [
      { cls: 'v-card--7 v-card--amber', eyebrow: 'Automod', h3: '编辑过的消息，它也读。', p: `钓鱼链接、脏话、刷屏提及和消息刷屏，消息发来时查一遍，编辑后再查一遍——把旧消息改成钓鱼链接，绕不过去。它默认开着，这也正是 modlog 值得先做的原因。`, codes: ['phishing', 'mentions', 'spam'], items: [`四条规则，三个报告代码——<code>spam</code> 也管脏话，靠原因那一行区分`, '阈值可以按服务器调，词表也能在英文默认词之外自己加', '累进处罚：一天里违规三次就禁言，并私信说明为什么', `<code>delete_offending:false</code> 把它变成只报告不删除，适合想先观察一阵的服务器`], link: '/moderation/automod', linkText: '看 automod 文档' },
      { cls: 'v-card--5 v-card--chili', eyebrow: '服务器管理', h3: '一份历史，一个 modlog。', p: `警告、踢出、封禁、禁言和批量删除，全按同一个格式记下来。频道可以扫一眼看「今晚发生了什么」，也能按某个人的名字搜。`, items: [`管理员不能对同级或更高的人动手`, '确认消息保持私密；被处罚的人会收到私信，里面写清原因', `哪些事不记日志也写明了，包括审计日志那个缺口`], link: '/moderation/manual-moderation', linkText: '手动管理' },
      { cls: 'v-card--5 v-card--anime', eyebrow: '查询', h3: '给菜单，不靠猜。', p: '查动画、漫画、角色、制作人员和制作公司，再往下翻剧集、制作人员名单、相关条目、评论和预告片。一个标题可能指三样东西时，机器人会问你。', items: ['角色结果会写明每个角色出自哪部作品', '集数特别长的作品会说清列表停在哪，而不是悄悄结束', '数据来自 MyAnimeList（经 Tenrai），每张卡片上都标注了出处'], link: '/anime-manga/lookup', linkText: '查询与搜索' },
      { cls: 'v-card--7 v-card--schedule', eyebrow: '追番与放送表', h3: '你不让发，它就不发。', p: `你自己的追番列表、季度与放送时间表（倒计时按读者自己的时区算），还有三种定时帖子——admin 选好频道、逐个打开之前，全都关着。`, items: ['关注通知、季度汇总和每日推荐动画', '每个时间段每部作品只发一条，发在频道里——不是给每个关注者各发一封私信', '放送表默认按日本放送日分组，你另有要求再改'], link: '/anime-manga/watchlist-and-alerts', linkText: '追番列表与提醒' },
      { cls: 'v-card--6 v-card--quiz', eyebrow: '游戏', h3: '重启也丢不了的投票。', p: `选择题式的动漫答题，图片由机器人自己重新上传，CDN 状态不好那天也不会消失；还有服务器排行榜，和重启后照常计票的对决投票——票数存在数据库里。`, items: [], link: '/anime-manga/quiz-versus', linkText: '答题与对决投票' },
      { cls: 'v-card--6 v-card--manga', eyebrow: '分享与成人内容', h3: '私密是默认。', p: `查询只回给你一个人，分享是你用 <code>share:true</code> 主动做的决定。成人内容看你提问那个频道的 Discord 年龄限制标记——共享列表里也一样，别人按按钮，拿到的是他自己的私密副本。`, items: [], link: '/anime-manga/explicit-content', linkText: '分享怎么工作' },
    ],
  },
  setup: {
    eyebrow: '开始之前',
    h2: '设置很短，顺序有点讲究。',
    sub: `机器人一进服务器，automod 就开始干活；手动管理则会等 modlog 设好。就因为这个，modlog 值得先做，而不是「回头再说」。`,
    steps: [
      { h3: '邀请它，再把身份组抬高', html: `<a href="{p}/getting-started/invite">邀请</a>要九个权限，Administrator 不在里面。<a href="{p}/getting-started/permissions">权限</a>那一页逐个解释了它们，包括你只给一部分时哪些功能还能用。把机器人的身份组放到你打算让它管的身份组上面，不然 Discord 不会让它动手。` },
      { h3: '给它一个写日志的地方', html: `建一个只有管理团队能看的频道，指给机器人。你还站在那儿的时候，它就会检查 View Channel（查看频道）、Send Messages（发送消息）和 Embed Links（嵌入链接），缺哪个直接报出来。`, cmd: '/modlog set channel:#modlog' },
      { h3: '然后慢慢调', html: `<a href="{p}/getting-started/first-setup">首次设置</a>讲了谁算管理员、大多数服务器最先改的 automod 默认值，还有可选的动漫频道。如果你想在 automod 删任何东西之前先四处看看，那也只是一条命令的事。`, cmd: '/modconfig automod show' },
    ],
  },
  next: {
    eyebrow: '下一步去哪',
    h2: '从你的问题出发。',
    rows: [
      { q: '在设规则？', a: `Automod 那一页讲每个过滤器做什么、又故意不做什么；modlog 那一页让你看记录里实际会落下什么。`, link: '/moderation/automod' },
      { q: '是冲着动漫来的？', a: '查询与搜索是主入口。追番列表那一页讲追踪和定时帖子，成人内容那一页解释为什么有些类型只在年龄限制频道里出现。', link: '/anime-manga/lookup' },
      { q: '谁能运行什么？', a: `Discord 自己的权限按命令拆分管理权。白名单身份组不拆——它什么都能过，包括封禁，那一页在你用之前就把这话说清了。`, link: '/getting-started/permissions' },
      { q: '要确切的命令语法？', a: `现在最准的来源是 Discord 自己的命令选择器，原因写在下面那块面板里。指南在需要的地方会给出真实命令。`, link: '/reference/commands' },
    ],
  },
  unfinished: {
    eyebrow: '靠它之前先看',
    h2: "这份文档还没写完。",
    items: [
      { h3: '命令参考', html: `它现在还是<a href="{p}/reference/commands">占位页</a>。以后会从机器人自己的命令定义生成，而不是手写；那条流水线还没搭，所以这里故意不放一份手抄的列表，免得放着放着就过期了。` },
      { h3: '法律页面', html: `<a href="{p}/legal/privacy">隐私政策</a>和<a href="{p}/legal/terms">服务条款</a>是把事实填进去的草稿，不是定稿的法律文本。机器人送 Discord 验证之前，它们还得认真过一遍。` },
      { h3: '邀请', html: `没有邀请。机器人还没公开，所以<a href="{p}/getting-started/invite">邀请页</a>只描述邀请本身——它的 scopes 和确切的权限整数——而不是链到一个不存在的东西。` },
    ],
  },
  closing: {
    before: '先从 ', accent: 'modlog 开始。',
    p: `就一条命令。区别在于：一个机器人你查得了账，另一个把消息删进虚空。`,
    primary: '首次设置', secondary: '一条记录长什么样',
  },
  footer: {
    brand: 'Rawnen 是一个做服务器管理和动画与漫画的 Discord 机器人。这份文档按实际运行的代码写。',
    credit: '动画与漫画数据来自 MyAnimeList（经 Tenrai）。',
    status: "机器人还没公开。",
    github: 'GitHub 上的文档',
  },
  mockup: {
    caption: '示意图：Rawnen 发的两样东西——modlog 频道里的一份 automod 报告，和一张分享进频道的动画查询卡片。',
    channels: '文字频道',
    today1: '今天 02:14', today2: '今天 21:03',
    used: '使用了',
    shareNote: `默认私密。这条会出现在这里，是因为 mira 传了 <code>share:true</code>。`,
  },
  notFound: { h1: "这里什么都没记。", sub: '找不到这一页。上面的板块标签还能用。', home: '回首页', start: '快速开始' },
}
