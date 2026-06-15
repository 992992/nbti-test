/**
 * 发疯版NBTI — 核心数据
 * 包含：四个发疯维度定义、40道测试题（每题4选项）、16种疯癫人格类型
 */
const NBTI_DATA = {

  // ========== 四个发疯维度 ==========
  dimensions: [
    {
      id: 'WN', name: '精神状态外显度',
      sideA: { code: 'W', name: '外放疯', emoji: '📢',
        desc: '情绪写在脸上，想到什么说什么。朋友圈一天八条动态，疯是社交名片。' },
      sideB: { code: 'N', name: '内敛疯', emoji: '🎭',
        desc: '表面正常人类，内心弹幕刷屏。社交面具焊死在脸上，互联网才是真正的发疯主战场。' }
    },
    {
      id: 'SA', name: '发疯触发模式',
      sideA: { code: 'S', name: '现实疯', emoji: '💼',
        desc: '因具体事物发疯：甲方改了第17版需求、外卖超时40分钟。愤怒有明确导火索。' },
      sideB: { code: 'A', name: '抽象疯', emoji: '🌌',
        desc: '因抽象概念发疯：存在主义危机、后现代荒诞。发疯原因需要一篇论文来解释。' }
    },
    {
      id: 'CH', name: '发疯表达方式',
      sideA: { code: 'C', name: '冷脸疯', emoji: '🧊',
        desc: '用最平静的语气说最疯的话。面无表情讲地狱笑话，情绪波动以毫伏计。' },
      sideB: { code: 'H', name: '热脸疯', emoji: '🔥',
        desc: '用感叹号和表情包轰炸所有人。每句话配三个emoji，疯得热烈奔放。' }
    },
    {
      id: 'JR', name: '发疯时间管理',
      sideA: { code: 'J', name: '即时疯', emoji: '⚡',
        desc: '当场发作绝不内耗。不爽立刻说，疯得快去得也快，像夏天的雷阵雨。' },
      sideB: { code: 'R', name: '蓄力疯', emoji: '💣',
        desc: '默默记账攒到一次性爆炸。怨气像高压锅，你不知道什么时候会炸。' }
    }
  ],

  // ========== 40道测试题（每维度10题，每题4个选项） ==========
  questions: [

    // ********** W/N 维度：外放疯 vs 内敛疯 (Q1-Q10) **********
    {
      id: 1, dimension: 'WN',
      text: '你在朋友圈刷到一条让人血压飙升的新闻，你会？',
      options: [
        { text: '立刻转发并激情输出两百字小作文，让所有人都看到我的态度', type: 'W', emoji: '📢', weight: 2 },
        { text: '转发但只写一句简短评论，主要让懂的人懂', type: 'W', emoji: '💬', weight: 1 },
        { text: '截图发给几个最亲密的朋友，在小范围里疯狂吐槽', type: 'N', emoji: '📩', weight: 1 },
        { text: '默默截图存在手机里，内心骂了一万遍但表面风平浪静', type: 'N', emoji: '🤐', weight: 2 }
      ]
    },
    {
      id: 2, dimension: 'WN',
      text: '公司团建去KTV，你的角色通常是？',
      options: [
        { text: '抢麦担当！从头唱到尾，气氛组MVP，全场最佳表演者', type: 'W', emoji: '🎤', weight: 2 },
        { text: '被大家怂恿后上去唱了一首，唱完还挺开心的又点了一首', type: 'W', emoji: '🎵', weight: 1 },
        { text: '帮忙点歌递话筒拍照，偶尔跟着哼两句但不会主动拿麦', type: 'N', emoji: '📋', weight: 1 },
        { text: '全程坐在角落摇沙锤，内心已经热唱了一整场但张不开嘴', type: 'N', emoji: '🎭', weight: 2 }
      ]
    },
    {
      id: 3, dimension: 'WN',
      text: '在公共场合看到一个穿搭极其离谱的路人，你的反应是？',
      options: [
        { text: '直接和同行的朋友大声点评，音量控制不住地越来越大', type: 'W', emoji: '👀', weight: 2 },
        { text: '小声凑到朋友耳边说"你快看那个人"，偷偷指一下自己先笑了', type: 'W', emoji: '🤭', weight: 1 },
        { text: '拍了下来但犹豫了五分钟才决定发给谁，最后发到了闺蜜/兄弟群', type: 'N', emoji: '📸', weight: 1 },
        { text: '默默在心里完成了一整套吐槽，但表面完全不为所动', type: 'N', emoji: '🗿', weight: 2 }
      ]
    },
    {
      id: 4, dimension: 'WN',
      text: '被甲方/老板气到灵魂出窍的那一刻，你的第一反应是？',
      options: [
        { text: '当场脸黑，方圆十米全都感受到了低气压，有人偷偷问你同事"ta怎么了"', type: 'W', emoji: '😤', weight: 2 },
        { text: '深吸一口气说"这个我需要再确认一下"，语气里明显带着火', type: 'W', emoji: '💢', weight: 1 },
        { text: '微笑点头说"好的呢收到"，转头给朋友发二十条语音疯狂吐槽', type: 'N', emoji: '🙂', weight: 1 },
        { text: '全程微笑应对，心里已经写完了一封万字辞职信和一部复仇小说', type: 'N', emoji: '📝', weight: 2 }
      ]
    },
    {
      id: 5, dimension: 'WN',
      text: '关于微信状态/朋友圈，以下哪项最接近你的使用习惯？',
      options: [
        { text: '基本每天更新，今日心情实时播报，屁大点事都值得发一条', type: 'W', emoji: '📱', weight: 2 },
        { text: '一周发个两三次，主要是周末出去玩了或者吃了顿好的才发', type: 'W', emoji: '🍽️', weight: 1 },
        { text: '偶尔转发行业文章或发节日祝福，私生活几乎不在朋友圈展示', type: 'N', emoji: '🔗', weight: 1 },
        { text: '上一次发朋友圈是前年过年，微信状态功能都没打开过', type: 'N', emoji: '📴', weight: 2 }
      ]
    },
    {
      id: 6, dimension: 'WN',
      text: '旅行中遇到突发状况（酒店踩雷/航班取消），你的处理方式是？',
      options: [
        { text: '当场激情吐槽，拉着前台一顿输出，和旁边同样遭殃的游客组团维权', type: 'W', emoji: '💢', weight: 2 },
        { text: '先跟同行的朋友吐槽一顿舒缓情绪，然后一起想办法解决', type: 'W', emoji: '🗣️', weight: 1 },
        { text: '表面淡定处理完所有手续，回到房间才在微信上跟亲友哭诉', type: 'N', emoji: '🏨', weight: 1 },
        { text: '全程自己扛默默搞定一切，三天后朋友问起才轻描淡写提了一句', type: 'N', emoji: '😶', weight: 2 }
      ]
    },
    {
      id: 7, dimension: 'WN',
      text: '电梯里遇到一个不太熟但认识的公司同事，你会？',
      options: [
        { text: '主动开启话题，从天气聊到周末安排再到对方穿搭一气呵成', type: 'W', emoji: '🗣️', weight: 2 },
        { text: '友好地点个头打个招呼，对方接话了就跟两句，不接就算了', type: 'W', emoji: '👋', weight: 1 },
        { text: '微笑点头示意，然后低头假装看手机，内心祈祷"不要找我聊天"', type: 'N', emoji: '📱', weight: 1 },
        { text: '死死盯着楼层数字，在心里把那串数字跳动的节奏编成了一首歌', type: 'N', emoji: '🛗', weight: 2 }
      ]
    },
    {
      id: 8, dimension: 'WN',
      text: '你在社交媒体上的头像更接近哪种风格？',
      options: [
        { text: '自己最新的自拍或生活照，而且平均一两个月换一次', type: 'W', emoji: '🤳', weight: 2 },
        { text: '虽然是自己照片但是精心挑选过的侧脸/背影/氛围感照片', type: 'W', emoji: '📷', weight: 1 },
        { text: '卡通人物/萌宠/风景/图案，总之不是自己的脸', type: 'N', emoji: '🐱', weight: 1 },
        { text: '纯色块/默认头像/三年前设置的老图，早就忘了是什么样的', type: 'N', emoji: '⬛', weight: 2 }
      ]
    },
    {
      id: 9, dimension: 'WN',
      text: '开会时有人提了一个你觉得非常离谱的方案，你会？',
      options: [
        { text: '当场委婉但明确地提出反对意见，并给出三个理由', type: 'W', emoji: '🙋', weight: 2 },
        { text: '先不做声等领导表态，之后再小心翼翼地附和一个委婉的反对', type: 'W', emoji: '🤔', weight: 1 },
        { text: '在自己的笔记本上写了一页吐槽，但在会上什么也没说', type: 'N', emoji: '📝', weight: 1 },
        { text: '会议纪要上写了"此处存疑"四个字，内心已经把桌子掀了八百次', type: 'N', emoji: '📋', weight: 2 }
      ]
    },
    {
      id: 10, dimension: 'WN',
      text: '遇到一件超级开心的事，你的分享方式是？',
      options: [
        { text: '立刻发朋友圈/发微博/发群聊，恨不得拿大喇叭向全世界广播', type: 'W', emoji: '📣', weight: 2 },
        { text: '给最亲近的两三个人发了消息分享，但没发朋友圈', type: 'W', emoji: '💌', weight: 1 },
        { text: '心里高兴但没特意跟谁说，有人问起才轻描淡写提一嘴', type: 'N', emoji: '😊', weight: 1 },
        { text: '独自坐在椅子上嘴角疯狂上扬，内心炸了满天烟花但外表稳如老狗', type: 'N', emoji: '🎆', weight: 2 }
      ]
    },

    // ********** S/A 维度：现实疯 vs 抽象疯 (Q11-Q20) **********
    {
      id: 11, dimension: 'SA',
      text: '你深夜失眠的时候，脑子里主要在想什么？',
      options: [
        { text: '明天的待办事项、下个月的信用卡账单、明年的房租涨幅', type: 'S', emoji: '📊', weight: 2 },
        { text: '白天和同事说的一句话是不是不太合适，明天要不要解释一下', type: 'S', emoji: '🤔', weight: 1 },
        { text: '要是能穿越到古代会怎么样？于是脑补了一整套穿越小说设定', type: 'A', emoji: '⏳', weight: 1 },
        { text: '"如果时间是一个圈那我是不是永远困在失眠的这一刻宇宙的尽头到底是什么"', type: 'A', emoji: '🌌', weight: 2 }
      ]
    },
    {
      id: 12, dimension: 'SA',
      text: '刷手机时，哪种内容最能让你在一个页面上停留十分钟以上？',
      options: [
        { text: '职场吐槽/消费避雷/社会新闻/离谱八卦，每条都想点进去看', type: 'S', emoji: '📰', weight: 2 },
        { text: '实用教程/薅羊毛攻略/租房买房经验，觉得有用就收藏', type: 'S', emoji: '🛠️', weight: 1 },
        { text: '深度文化评论/冷门艺术解读/亚文化圈层的长篇分析', type: 'A', emoji: '🎨', weight: 1 },
        { text: '宇宙科普/哲学meme/赛博朋克美学/后现代主义——看完了还要想很久', type: 'A', emoji: '🔮', weight: 2 }
      ]
    },
    {
      id: 13, dimension: 'SA',
      text: '你觉得以下哪种情况最恐怖？',
      options: [
        { text: '信用卡刷爆了、房贷还不上了、五险一金断了、被优化了', type: 'S', emoji: '😱', weight: 2 },
        { text: '手机丢了所有照片没备份、论文写到一半没保存、WiFi突然断了', type: 'S', emoji: '💾', weight: 1 },
        { text: '发现你的意识可能已经被上传到了云端而你不知道', type: 'A', emoji: '☁️', weight: 1 },
        { text: 'AI觉醒后决定人类不需要存在、缸中之脑、我们活在模拟中', type: 'A', emoji: '🤖', weight: 2 }
      ]
    },
    {
      id: 14, dimension: 'SA',
      text: '你吐槽工作的侧重点通常是？',
      options: [
        { text: '甲方改了第18版/工资太低了/加班太多了/通勤太远了/食堂太难吃了', type: 'S', emoji: '💼', weight: 2 },
        { text: '同事太卷了/会议效率太低了/周报太形式主义了/流程太冗长了', type: 'S', emoji: '📋', weight: 1 },
        { text: '我的工作有什么意义呢/我是不是被异化了/创造力在流水线上被消磨', type: 'A', emoji: '🤔', weight: 1 },
        { text: '劳动异化/资本主义对人的物化/工作本质的荒诞性/我是不是在等待戈多', type: 'A', emoji: '📖', weight: 2 }
      ]
    },
    {
      id: 15, dimension: 'SA',
      text: '让你瞬间破防的事情更可能是？',
      options: [
        { text: '外卖迟了四十分钟然后洒了/地铁坐过站了/钥匙忘在公司了', type: 'S', emoji: '🍜', weight: 2 },
        { text: '排了很久的队结果卖完了/终于等到快递结果发错货了', type: 'S', emoji: '📦', weight: 1 },
        { text: '突然意识到"我所追求的一切到底是不是自己真正想要的"', type: 'A', emoji: '💭', weight: 1 },
        { text: '凌晨刷到一条"我们为什么要活着"的短视频，然后开始回顾整个人生', type: 'A', emoji: '🎬', weight: 2 }
      ]
    },
    {
      id: 16, dimension: 'SA',
      text: '以下哪个更接近你对"成功"的定义？',
      options: [
        { text: '财务自由，购物车一键清空不看价格，想去哪玩说走就走', type: 'S', emoji: '🛒', weight: 2 },
        { text: '有一套自己的房子、一份稳定的工作、一个和睦的家庭', type: 'S', emoji: '🏠', weight: 1 },
        { text: '做自己喜欢的事并因此得到认可，哪怕赚得不多', type: 'A', emoji: '🌟', weight: 1 },
        { text: '精神自由内心平静，不再被焦虑和恐惧支配——想通了比什么都重要', type: 'A', emoji: '🧘', weight: 2 }
      ]
    },
    {
      id: 17, dimension: 'SA',
      text: '看电影时最能触动你的是什么？',
      options: [
        { text: '主角经历的困境太真实了，为了生计奔波、和家人吵架——看哭了', type: 'S', emoji: '😢', weight: 2 },
        { text: '某个生活化的细节引起共鸣，像"这不就是我上周发生的事吗"', type: 'S', emoji: '🎬', weight: 1 },
        { text: '导演用了一种很巧妙的结构来讲故事，形式本身就是内容', type: 'A', emoji: '🎞️', weight: 1 },
        { text: '电影背后折射的人类存在困境和哲学隐喻，看完后沉思了两天', type: 'A', emoji: '🤯', weight: 2 }
      ]
    },
    {
      id: 18, dimension: 'SA',
      text: '你最喜欢的互联网内容类型是？',
      options: [
        { text: '生活小妙招/做饭教程/租房攻略/兼职副业推荐——实在有用', type: 'S', emoji: '🔧', weight: 2 },
        { text: '有趣的Vlog/探店视频/生活类博主——看着轻松解压', type: 'S', emoji: '📹', weight: 1 },
        { text: '学者访谈/艺术批评/社会学解读——能引起思考', type: 'A', emoji: '📚', weight: 1 },
        { text: '哲学解读/亚文化深潜/人类学观察/技术哲学——烧脑但上瘾', type: 'A', emoji: '🧠', weight: 2 }
      ]
    },
    {
      id: 19, dimension: 'SA',
      text: '朋友失恋找你哭诉，你开口说的第一句更可能是？',
      options: [
        { text: '"走，带你去吃顿好的，旧的不去新的不来，明天给你介绍个更好的"', type: 'S', emoji: '🍲', weight: 2 },
        { text: '"别哭了，你值得更好的。来来来我们先点个外卖边说边吃"', type: 'S', emoji: '🥡', weight: 1 },
        { text: '"我理解你的感受，每一段关系的结束都像一次小小的死亡"', type: 'A', emoji: '🕯️', weight: 1 },
        { text: '"爱情本身是一种社会建构，你的痛苦是被叙事传统规训的结果。但疼是真的，我陪你"', type: 'A', emoji: '📖', weight: 2 }
      ]
    },
    {
      id: 20, dimension: 'SA',
      text: '你焦虑的核心来源更接近？',
      options: [
        { text: '钱不够花、房贷太高、工作不稳定、父母催婚——现实压力山大', type: 'S', emoji: '🏔️', weight: 2 },
        { text: '和别人比起来进度太慢了，同龄人都在买房自己还在月光', type: 'S', emoji: '🏃', weight: 1 },
        { text: '隐隐觉得现在的生活方式不是自己真正想要的，但又说不清想要什么', type: 'A', emoji: '🌫️', weight: 1 },
        { text: '人类文明的归宿、数字时代的异化、自由意志到底存不存在', type: 'A', emoji: '🌍', weight: 2 }
      ]
    },

    // ********** C/H 维度：冷脸疯 vs 热脸疯 (Q21-Q30) **********
    {
      id: 21, dimension: 'CH',
      text: '你表达愤怒的主要方式是？',
      options: [
        { text: '沉默模式——不说话不看你周身散发冷气，用眼神完成所有攻击', type: 'C', emoji: '🧊', weight: 2 },
        { text: '用比平时低两度的语气说话，话里带刺但不仔细听还以为正常对话', type: 'C', emoji: '🗡️', weight: 1 },
        { text: '音量明显提高，用词逐渐激烈，表情和手势都丰富起来', type: 'H', emoji: '😠', weight: 1 },
        { text: '激情开麦火力全开！语言输出密度堪比加特林，每句话自带感叹号', type: 'H', emoji: '🔥', weight: 2 }
      ]
    },
    {
      id: 22, dimension: 'CH',
      text: '你在视频网站发弹幕的风格更接近？',
      options: [
        { text: '从来不弹幕，只看。觉得大部分弹幕都没什么营养', type: 'C', emoji: '🚫', weight: 2 },
        { text: '偶尔在最精彩的地方飘过一个精准犀利的短评，深藏功与名', type: 'C', emoji: '🗿', weight: 1 },
        { text: '看到好笑的会发"哈哈哈哈"和emoji，有共鸣的立刻敲键盘回应', type: 'H', emoji: '😆', weight: 1 },
        { text: '"啊啊啊啊啊啊！！！这也太绝了吧哈哈哈哈救命！！！"——弹幕就是你的表情包展', type: 'H', emoji: '🤣', weight: 2 }
      ]
    },
    {
      id: 23, dimension: 'CH',
      text: '和朋友吐槽一件事的时候，你的表达风格是？',
      options: [
        { text: '用最平淡的陈述句讲最离谱的事，话越少反差越强，朋友听完愣了两秒才反应过来', type: 'C', emoji: '😐', weight: 2 },
        { text: '有逻辑地逐条分析像在做presentation，最后用一句冷静的金句收尾', type: 'C', emoji: '📊', weight: 1 },
        { text: '边说边比划声音逐渐变大，情绪饱满得快要从屏幕里溢出来', type: 'H', emoji: '🙌', weight: 1 },
        { text: '每句话至少配三个表情包，一口气发二十条消息，聊天记录翻三屏翻不完', type: 'H', emoji: '📢', weight: 2 }
      ]
    },
    {
      id: 24, dimension: 'CH',
      text: '被别人真心夸赞之后，你的反应是？',
      options: [
        { text: '面无表情说"谢谢"，语气像回复工作邮件，但内心已经高兴得放烟花', type: 'C', emoji: '🎆', weight: 2 },
        { text: '微微抿嘴笑了一下说"还好吧"，然后迅速转移话题', type: 'C', emoji: '🙂', weight: 1 },
        { text: '开心地说"真的吗谢谢！！"然后开始解释自己其实也没那么好', type: 'H', emoji: '😊', weight: 1 },
        { text: '原地蹦跶了三圈然后给对方发了十朵玫瑰花三个比心和一连串感叹号', type: 'H', emoji: '💐', weight: 2 }
      ]
    },
    {
      id: 25, dimension: 'CH',
      text: '你生气的时候，周围人的反应通常是？',
      options: [
        { text: '完全没察觉到——事后你说很生气，对方一脸震惊"啊？你刚才生气了？"', type: 'C', emoji: '😶', weight: 2 },
        { text: '有人小心翼翼问"你是不是不太高兴"，你说"没有啊"，氛围微妙变冷', type: 'C', emoji: '❄️', weight: 1 },
        { text: '能明显看出来你不高兴了，有朋友开始试图安抚或转移话题', type: 'H', emoji: '😟', weight: 1 },
        { text: '方圆十米气压骤降——没人敢靠近你半步，连保洁阿姨都绕着你走', type: 'H', emoji: '⛈️', weight: 2 }
      ]
    },
    {
      id: 26, dimension: 'CH',
      text: '用天气来形容你的情绪表达，你更接近？',
      options: [
        { text: '南极冰川——表面永远在零度以下，核心有什么只有你自己知道', type: 'C', emoji: '🧊', weight: 2 },
        { text: '冷锋过境——看着晴空万里，但气压已经悄悄变了', type: 'C', emoji: '🌫️', weight: 1 },
        { text: '盛夏午后——阳光灿烂，偶尔来场短暂暴雨但很快就放晴了', type: 'H', emoji: '🌤️', weight: 1 },
        { text: '火山喷发——无法忽视的存在感，所有人第一秒就能感受到你来了', type: 'H', emoji: '🌋', weight: 2 }
      ]
    },
    {
      id: 27, dimension: 'CH',
      text: '你在群聊里的存在方式是？',
      options: [
        { text: '潜水专业户，一个月冒一次泡，但每次发言都是精准暴击然后继续深潜', type: 'C', emoji: '🤿', weight: 2 },
        { text: '大部分时间潜水，看到感兴趣的话题会打几行字，打完继续消失', type: 'C', emoji: '💬', weight: 1 },
        { text: '积极回应——别人说话你经常接，有人发起话题你会参与讨论', type: 'H', emoji: '🗣️', weight: 1 },
        { text: '话题发动机！群的日活KPI靠你了，一个人撑起整个群的年度报告', type: 'H', emoji: '🎪', weight: 2 }
      ]
    },
    {
      id: 28, dimension: 'CH',
      text: '在街上看到一只超级可爱的小狗，你会？',
      options: [
        { text: '内心已融化成一滩水，但脸上只是微微一笑，多看了两眼就走了', type: 'C', emoji: '🐕', weight: 2 },
        { text: '停下脚步看了半分钟，心里想"好可爱"但忍住没发出任何声音', type: 'C', emoji: '🐶', weight: 1 },
        { text: '笑着对朋友说"你看那狗好可爱啊"然后拍了一张照片', type: 'H', emoji: '📸', weight: 1 },
        { text: '当场蹲下来对着小狗发出意义不明的尖叫，拍二十张照片发到所有群', type: 'H', emoji: '🐾', weight: 2 }
      ]
    },
    {
      id: 29, dimension: 'CH',
      text: '你觉得自己的幽默感更接近哪种？',
      options: [
        { text: '冷面笑匠——地狱笑话/黑色幽默/dry humor，说完全场沉默了半秒然后爆笑', type: 'C', emoji: '🥶', weight: 2 },
        { text: '冷幽默——喜欢轻描淡写地埋梗，懂的人会心一笑，不懂的miss了也不知道', type: 'C', emoji: '😏', weight: 1 },
        { text: '热梗爱好者——紧跟流行梗，时不时冒出一些热门的搞笑表达', type: 'H', emoji: '😆', weight: 1 },
        { text: '即兴表演天才——现挂能力拉满，随便一个日常都能编成段子笑到所有人拍大腿', type: 'H', emoji: '🤣', weight: 2 }
      ]
    },
    {
      id: 30, dimension: 'CH',
      text: '被一部电影/一本书感动到的时候，你的外在表现是？',
      options: [
        { text: '内心翻江倒海泪流满面，但表情像是在研读学术文献，别人完全看不出来', type: 'C', emoji: '📖', weight: 2 },
        { text: '悄悄擦了擦眼角，如果被人发现就说"眼睛进东西了"', type: 'C', emoji: '👁️', weight: 1 },
        { text: '纸巾抽了一张又一张，虽然没出声但旁边的人一看就知道你哭了', type: 'H', emoji: '😢', weight: 1 },
        { text: '哭得稀里哗啦毫不在意旁人眼光，看完还要写五百字观后感发朋友圈', type: 'H', emoji: '😭', weight: 2 }
      ]
    },

    // ********** J/R 维度：即时疯 vs 蓄力疯 (Q31-Q40) **********
    {
      id: 31, dimension: 'JR',
      text: '当你对某个人有意见时，你的处理方式是？',
      options: [
        { text: '当场就说了——有仇当场报是人生信条，绝不委屈自己多憋一分钟', type: 'J', emoji: '⚡', weight: 2 },
        { text: '先忍一忍，但如果对方太过分了还是会当场提出来', type: 'J', emoji: '⚖️', weight: 1 },
        { text: '先记下来，找一个合适的时机"顺便"提一嘴', type: 'R', emoji: '📝', weight: 1 },
        { text: '默默记在小本本上，攒到一定程度找个完美时机一次性算总账', type: 'R', emoji: '🗄️', weight: 2 }
      ]
    },
    {
      id: 32, dimension: 'JR',
      text: '吵架之后，你的处理方式是？',
      options: [
        { text: '吵完五分钟就忘了，转头问对方"晚上吃啥？火锅还是烧烤？"', type: 'J', emoji: '🍲', weight: 2 },
        { text: '气头过了之后就正常说话，不会刻意冷战但也不会马上亲热', type: 'J', emoji: '🤝', weight: 1 },
        { text: '先冷一阵子，等自己情绪完全平复了再主动找对方聊聊', type: 'R', emoji: '❄️', weight: 1 },
        { text: '冷战至少三天，期间把去年的旧账也翻出来在心里重新过一遍', type: 'R', emoji: '📚', weight: 2 }
      ]
    },
    {
      id: 33, dimension: 'JR',
      text: '以下哪句更接近你的发疯哲学？',
      options: [
        { text: '"有屁快放有疯就发，内耗是人生最大的浪费！当场爽了才是真的爽"', type: 'J', emoji: '💨', weight: 2 },
        { text: '"大部分时候当场就说了，但偶尔也会考虑一下场合和后果"', type: 'J', emoji: '🤔', weight: 1 },
        { text: '"有些事当场说太冲动，冷一冷再说反而效果更好"', type: 'R', emoji: '🧊', weight: 1 },
        { text: '"君子发疯十年不晚。情绪要攒够了再释放，复仇是一道需要慢炖的菜"', type: 'R', emoji: '⏳', weight: 2 }
      ]
    },
    {
      id: 34, dimension: 'JR',
      text: '用动物来比喻你的情绪管理，你更接近？',
      options: [
        { text: '金鱼——七秒记忆，情绪来去如风，这一秒生气下一秒已经忘了为什么', type: 'J', emoji: '🐟', weight: 2 },
        { text: '麻雀——叽叽喳喳把情绪说出来，说完就飞走了不往心里去', type: 'J', emoji: '🐦', weight: 1 },
        { text: '骆驼——能驮很重很远，每一步都忍辱负重地记在心里', type: 'R', emoji: '🐪', weight: 1 },
        { text: '松鼠——每一颗情绪的松果都记得埋在哪，过冬时候翻出来颗颗分明', type: 'R', emoji: '🐿️', weight: 2 }
      ]
    },
    {
      id: 35, dimension: 'JR',
      text: '面对明显不公平的待遇时，你的第一反应是？',
      options: [
        { text: '当场就开怼，气势不能输，就算吵不赢也要让对方知道你的态度', type: 'J', emoji: '⚔️', weight: 2 },
        { text: '先问清原因再决定要不要发作，不能不明不白地发火', type: 'J', emoji: '🔍', weight: 1 },
        { text: '表面接受但心里记下了，回去后越想越气，在某个深夜疯狂吐槽', type: 'R', emoji: '🌙', weight: 1 },
        { text: '嘴上说"没关系的"，脑子里已经写完了一篇万字檄文加三个应对方案', type: 'R', emoji: '✍️', weight: 2 }
      ]
    },
    {
      id: 36, dimension: 'JR',
      text: '你的情绪爆发模式更接近以下哪种比喻？',
      options: [
        { text: '打火机——一点就着，但烧完就灭了，来得快去得也快不记旧账', type: 'J', emoji: '🔥', weight: 2 },
        { text: '摔炮——啪的一声就炸了，声音大但威力不大，吓人一跳就结束了', type: 'J', emoji: '🧨', weight: 1 },
        { text: '定时炸弹——平时看着人畜无害但内心的倒计时在滴答滴答地走', type: 'R', emoji: '⏰', weight: 1 },
        { text: '高压锅——平时无声无息，一旦炸了整个厨房都得重新装修', type: 'R', emoji: '💥', weight: 2 }
      ]
    },
    {
      id: 37, dimension: 'JR',
      text: '关于"记仇"这件事，以下哪项最接近你的真实状态？',
      options: [
        { text: '记什么仇？我根本不记仇——当场就报了，报完就忘了', type: 'J', emoji: '😤', weight: 2 },
        { text: '当时挺生气的，但过了几天就忘了具体细节，只剩一个模糊的不开心', type: 'J', emoji: '🌫️', weight: 1 },
        { text: '嘴上说"没事都过去了"，但如果你问三年前的事我还能把细节全说出来', type: 'R', emoji: '🗂️', weight: 1 },
        { text: '2022年3月谁在会议上说了什么用什么语气配什么表情，至今记忆犹新', type: 'R', emoji: '📚', weight: 2 }
      ]
    },
    {
      id: 38, dimension: 'JR',
      text: '莫名其妙被拉进一个完全不感兴趣的群聊，你会？',
      options: [
        { text: '进去看了一眼内容不感兴趣，当场就退了，干净利落', type: 'J', emoji: '🚪', weight: 2 },
        { text: '发了句"不好意思这个群不太适合我"然后退群', type: 'J', emoji: '👋', weight: 1 },
        { text: '设置了免打扰然后让群聊自己沉下去，过几天默默退', type: 'R', emoji: '🔕', weight: 1 },
        { text: '不设免打扰也不退，每次消息弹出来都在心里骂一句，三个月后的深夜终于退出', type: 'R', emoji: '😶', weight: 2 }
      ]
    },
    {
      id: 39, dimension: 'JR',
      text: '双十一/618买东西，以下哪种更接近你的操作？',
      options: [
        { text: '看中什么当场就下单了，等不到活动价，省十块钱不值得等半个月', type: 'J', emoji: '🛒', weight: 2 },
        { text: '大件会等一等活动，小东西看到就买了懒得等', type: 'J', emoji: '💰', weight: 1 },
        { text: '提前一周加购物车比对价格和活动，但不会精确到Excel', type: 'R', emoji: '📋', weight: 1 },
        { text: '提前一个月加购物车，Excel算满减最优解，蹲零点抢前100名半价', type: 'R', emoji: '📊', weight: 2 }
      ]
    },
    {
      id: 40, dimension: 'JR',
      text: '如果你写情绪日记，内容最接近哪种风格？',
      options: [
        { text: '今天的事今天记今天气今天忘。每篇不超三行，翻篇速度如翻书', type: 'J', emoji: '📝', weight: 2 },
        { text: '"今天有点不爽，但算了。明天又是新的一天。"——典型的翻篇型日记', type: 'J', emoji: '☀️', weight: 1 },
        { text: '偶尔想起来写一次，写得挺长，主要是最近累积的一些想法和情绪', type: 'R', emoji: '✍️', weight: 1 },
        { text: '每篇开头都在翻旧账，2022年的一个眼神至今还是置顶条目，时间线清晰证据链完整', type: 'R', emoji: '📚', weight: 2 }
      ]
    }
  ],

  // ========== 16种疯癫人格类型 ==========
  types: {
    'WSCJ': { code: 'WSCJ', name: '街疯', subtitle: '街头发疯艺术家', emoji: '🎪', description: '随时随地大小疯，在便利店都能整出一场个人演唱会。情绪开关永远在ON档，社恐见了绕道走，社牛见了直呼内行。你的发疯是行为艺术，公共场合就是你的舞台。属于「只要我不尴尬尴尬的就是别人」型疯格。', traits: ['外放', '务实', '冷静', '即时'], advice: '你的疯是打开世界的方式，但偶尔关一下开关对身边人的心脏也是一种保护。' },
    'WSCH': { code: 'WSCH', name: '冰火', subtitle: '冰面火山预警中', emoji: '🌋', description: '外表冷若冰霜，内心岩浆翻涌。PPT汇报时用标准普通话说出"这个需求让我想辞职"，同事以为你情绪稳定，只有你妈知道你昨晚在房间里摔了三个枕头。冷脸之下是暗流，正常之中藏疯狂。', traits: ['外放', '务实', '冷静', '蓄力'], advice: '憋着确实显得很体面，但记得定期释放压力——你的枕头也是有保质期的。' },
    'WSRJ': { code: 'WSRJ', name: '社疯', subtitle: '社交恐怖分子认证', emoji: '🎉', description: '把每个路人都发展成发疯搭子，排队五分钟就能和前后左右交换一生。朋友圈是大型连续剧现场，现实中是行走的E人气场。你的社交能量像一个永远耗不尽的充电宝，见谁都能插上去输出一通。', traits: ['外放', '务实', '热烈', '即时'], advice: '你的热情是世界的燃料，但不是所有人都需要立刻充满电。偶尔让人静一静。' },
    'WSRH': { code: 'WSRH', name: '阳炸', subtitle: '阳光开朗炸弹人', emoji: '💣', description: '用最灿烂的笑脸说出最吓人的话。"没事的我很好^^"后面永远跟着二十页小作文。微笑是你的保护色，但笑容的弧度里藏着你看似不经意实则精确计算过的杀伤力。当代互联网阳光暗黑学代表人物。', traits: ['外放', '务实', '热烈', '蓄力'], advice: '笑容确实是武器，但不用每次都上膛。有些事不需要铺垫二十页小作文。' },
    'WACJ': { code: 'WACJ', name: '赛疯', subtitle: '赛博精神病证持有者', emoji: '👾', description: '在元宇宙发疯，在现实世界唯唯诺诺。能用三句话从天气聊到缸中之脑，从外卖聊到数字永生。你的发疯语录需要维基百科词条来解释，正常人听你讲话三分钟就会陷入存在主义危机。', traits: ['外放', '抽象', '冷静', '即时'], advice: '你的思维是宇宙级，但有时候别人只是想聊一下今天的天气。' },
    'WACH': { code: 'WACH', name: '哲刺', subtitle: '哲学刺客联盟', emoji: '🗡️', description: '把"人生的意义是什么"当成破冰话题。别人问你吃了没，你回答"吃了，但我吃的是存在主义虚无的具象化体现"。聚餐时经常被所有人拉黑，但你并不在意——因为在他们拉黑你之前，你已经在思考为什么人类需要聚餐了。', traits: ['外放', '抽象', '冷静', '蓄力'], advice: '哲学是好的，但下次聚餐的时候先聊点八卦过渡一下，给朋友们一点缓冲时间。' },
    'WARJ': { code: 'WARJ', name: '抽疯', subtitle: '抽象话批发商', emoji: '🎭', description: '输出全靠梗，和人交流像在玩猜词游戏。一句话里三个热梗一个冷梗外加一个生僻meme，听不懂的人满脸问号，听得懂的人当场认亲。互联网十级学者认证，现实交流障碍者协会终身会员。', traits: ['外放', '抽象', '热烈', '即时'], advice: '你的梗库是宝藏，但给不懂梗的人留一个翻译通道——或者至少一个微笑。' },
    'WARH': { code: 'WARH', name: '网浪', subtitle: '互联网弄潮疯', emoji: '🌊', description: '追热点追出了使命感，每个热搜都是一场战争，每个瓜都必须吃到撑。表情包库存以TB计算，互联网文化活字典，热搜退热就等于这件事在地球上没有发生过。你是赛博海洋里最浪的那朵浪花。', traits: ['外放', '抽象', '热烈', '蓄力'], advice: '浪得高看得远，但互联网的潮水退得也快。别让热搜定义你的人生节奏。' },
    'NSCJ': { code: 'NSCJ', name: '卡夫', subtitle: '工位上的卡夫卡', emoji: '🪳', description: '表面在写周报，实际在写《变形记》。每次开会都在脑补自己变成甲虫逃离办公室。内耗之王，心里已经辞职了八百次，嘴上还在说"好的没问题收到马上改"。人类的悲欢并不相通，但你写周报时的绝望是共通的。', traits: ['内敛', '务实', '冷静', '即时'], advice: '偶尔把"好的没问题"换成"不好有问题"，世界不会塌的。试试看。' },
    'NSCH': { code: 'NSCH', name: '忍疯', subtitle: '忍者神疯训练营首席', emoji: '🥷', description: '憋到不能再憋了再憋一会儿。同事踩你脚你忍了，领导甩锅你忍了，外卖洒了你忍了，地铁坐过站你忍了。终有一天你会因为"WiFi信号断了一秒"这件小事而彻底崩溃，让所有人目瞪口呆。忍者神功练到满级。', traits: ['内敛', '务实', '冷静', '蓄力'], advice: '忍耐是美德，但你也需要定期清空缓存。压力不需要攒到系统崩溃才处理。' },
    'NSRJ': { code: 'NSRJ', name: '冷库', subtitle: '地狱笑话冷冻库管理员', emoji: '❄️', description: '脑内存储上千条地狱笑话，表面上却永远是个正经人。每次想说地狱笑话的时候都默默咽回去，然后在深夜的被窝里一个人笑到抽搐。库存只增不减，制冷效果一流。别人以为你无趣，其实你是有趣得不敢拿出来。', traits: ['内敛', '务实', '热烈', '即时'], advice: '地狱笑话是值钱的藏品，但偶尔拿出一两个给信得过的朋友看看，你会发现——世界更欢乐。' },
    'NSRH': { code: 'NSRH', name: '笑抑', subtitle: '微笑抑郁症在逃患者', emoji: '🎭', description: '朋友圈岁月静好，微博发疯文学。白天是正能量天使，凌晨三点是emo暗黑骑士。人设管理大师，演技堪比影帝。每个人都说你"看起来挺好的"，只有凌晨三点的天花板知道你真实的模样。', traits: ['内敛', '务实', '热烈', '蓄力'], advice: '不用在所有平台都维持人设。找一个你能卸下所有面具的地方，哪怕只是一个小号。' },
    'NACJ': { code: 'NACJ', name: '虚摆', subtitle: '虚无主义摆烂学博士', emoji: '🛋️', description: '"一切都没有意义，但我还是来了"。用最丧的态度干最卷的活，一边说"我摆烂了"一边把方案改了二十遍。行为艺术般的矛盾体，嘴上说着虚无，行动却在证明——虚无也可以很认真。加缪看了都直呼内行。', traits: ['内敛', '抽象', '冷静', '即时'], advice: '承认在乎不丢人。你的认真是你的一部分，不需要用"摆烂"来掩盖它。' },
    'NACH': { code: 'NACH', name: '夜诗', subtitle: '深夜emo诗人', emoji: '🌙', description: '深夜三点在网易云评论区写两千字文学创作，天亮之后删光一切继续当正常人。情绪有严格的排班表，凌晨零到四点排满了emo档期，白天档期则是"看起来一切正常"。你的文学才华属于月亮——太阳一出来就自动隐藏。', traits: ['内敛', '抽象', '冷静', '蓄力'], advice: '深夜的emo是通向自我的窗口，但也许可以试着留一首诗在白天，看看阳光下的它是什么样。' },
    'NARJ': { code: 'NARJ', name: '网巨', subtitle: '互联网巨人症III期', emoji: '🦖', description: '现实中的社恐，网络上的战狼。现实中说话声音像蚊子在叫，网上打字像机关枪扫射。两个号玩得明明白白——公司群和大号岁月静好，小号是疯人院院长。虚拟世界是你的主场，现实世界只是你的下载路径。', traits: ['内敛', '抽象', '热烈', '即时'], advice: '网络是好的避风港，但你网上的战斗力如果能分1%给现实，你会发现面对面也没那么可怕。' },
    'NARH': { code: 'NARH', name: '双面', subtitle: '双面人演技学院优秀毕业生', emoji: '🎬', description: '公司群里的正能量大使，微博里的发疯文学博主。领导和同事眼中的靠谱青年/女青年，只有小号关注者知道你精神状态的真实面貌。人设切换流畅无卡顿，演技已经融入了呼吸——"正常模式"是你的出厂设置，但后台永远在运行"发疯程序"。', traits: ['内敛', '抽象', '热烈', '蓄力'], advice: '双面不是缺陷，是生存智慧。但找一两个能让两面同时出现的人，会让你活得更轻松。' }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = NBTI_DATA;
}
