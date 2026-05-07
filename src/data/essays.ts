import type { Bilingual } from "./themes";

export type Essay = {
  id: string;
  title: Bilingual;
  subtitle: Bilingual;
  themeId: string;
  readingMin: number;
  body: Bilingual;          // markdown-lite — paragraphs separated by \n\n
  questions: Bilingual[];   // 3-5 discussion questions at the end
};

export const ESSAYS: Essay[] = [
  {
    id: "e001",
    title: { en: "On What Cannot Be Outrun", zh: "论那些无法逃出的事物" },
    subtitle: { en: "Grief, time, and the practice of not pretending.", zh: "哀伤、时间，以及不再假装的修行。" },
    themeId: "death",
    readingMin: 8,
    body: {
      en: "There is a category of difficulty in this life that does not yield to effort. It does not respect optimism. It cannot be hacked, biohacked, or reframed away. You can only — strange word, ancient word — endure it.\n\nGrief is the tutor for this category. We get a great deal of training, in modern life, in problems that submit to action. Bills can be paid, illnesses can be treated, deals can be closed. The mind, fed on a diet of solvable problems, develops the conviction that everything is solvable, given enough cleverness. Then someone we love dies, and we discover that this was never how the world worked. Grief is not a problem the mind solves. Grief is a country the body travels through, and the mind comes along for the ride, and there is no faster route. People who try to take a faster route arrive somewhere that looks like recovery but isn't; they have skipped the country, and the country comes for them later, often dressed as something else.\n\nThis is not an argument for despair. It is an argument for accuracy. We mislead ourselves about what kind of difficulty something is, and the mislabeling makes us miserable. A grief that is being treated like a project is more painful than a grief that is being treated like a season. A loss that is being treated like a failure is more painful than a loss that is being treated like a loss. The Stoics had a word for this — to discriminate between what is in your control and what is not — and it is one of the cheapest, most life-altering distinctions available to a person.\n\nThe news here, after years of trying to outrun the unrouteoutrunnable: it is more bearable when not outrun. The body, given permission to feel, eventually feels through. The mind, given permission to not understand, eventually rests. The strange gift of accepting what cannot be outrun is that it gives back to you the rest of your life, which had been on hold while you were running.\n\nNot all problems are solvable. Some are only liveable. It is not a defeat to know the difference. It is the entrance to adulthood.",
      zh: "这一生有一类难——它不向努力屈服。它对乐观毫不在意。无法用技巧、用生物黑客、用重新框架去抹平。你只能——一个奇怪的、古老的字——忍受它。\n\n哀伤是这一类难的教师。在现代生活里，我们被训练得相当擅长那一类向行动屈服的问题。账单可以缴清、疾病可以治、交易可以谈成。心智吃着这些『可解之题』长大，渐渐相信：一切——只要够聪明——都可解。然后我们所爱之人死了——我们才发现，世界从来不是这么运转的。哀伤不是心智去解的题。哀伤是身体要走过的国——心智跟着它走，没有更快的路。试图走捷径的人，会到达一个看起来像复原的地方，其实不是。他们跳过了那个国——那个国，过些时候会来找他们，常常穿着别样的衣服。\n\n这不是要人绝望。这是要人精确。我们常给一种难贴错标签——错贴的标签让我们更苦。一场被当作『项目』在管理的哀伤——比一场被当作『季节』在度过的哀伤更痛。一次被当作『失败』在追究的失去——比一次被当作『失去』本身的失去更痛。斯多葛派为此造了一个词——分辨『在你之内』与『不在你之内』——这是一个人能得到的、最便宜、也最改变命运的区分之一。\n\n经过多年试图逃出『不可逃』之物之后，消息是这样的：当你不再逃——它变得更可承受。身体得到允许去感觉时，终能感受过去。心智得到允许去不理解时，终能歇下。接受那不可逃之物的奇怪礼物是——它把你余下的人生还给你；那段人生，本一直被你按着暂停键，而你在跑。\n\n并非所有问题都可解。有的只能去活。能分辨这一差别——不是失败。这是成年的入口。",
    },
    questions: [
      { en: "What in your life are you treating as a problem when it might be a season?", zh: "你正以『问题』之名处理的——是否其实是一个『季节』？" },
      { en: "Where have you been outrunning something that is asking to be sat with?", zh: "你一直在逃的——是否在请求你坐下来？" },
      { en: "What would change about today if you accepted what is not in your control?", zh: "若你接受了不在你控制之内的——今天会有何不同？" },
    ],
  },
  {
    id: "e002",
    title: { en: "The Discipline of Hope", zh: "希望的纪律" },
    subtitle: { en: "Not optimism. Not denial. The harder, quieter thing.", zh: "不是乐观。不是否认。比那更难、更安静的事。" },
    themeId: "purpose",
    readingMin: 7,
    body: {
      en: "There is a temperament that calls itself realistic and means cynical. It thinks it is sober about the world. It is not. It is doing something easier than realism: it is preemptively giving up, in order to never be disappointed. Hope, by contrast, is a discipline. It commits without insurance.\n\nReal hope is not the conviction that things will work out. It is the conviction that one's life means something regardless of how things work out, and so one might as well live it as if it does. The Czech writer Václav Havel — playwright, prisoner, eventual president — defined hope this way after years in jail under a regime that could have crushed him. He did not say things would get better. He said: even if they don't, this work I am doing is worth doing.\n\nThis kind of hope is not a feeling. It is a posture, a stance taken with the full body. You don't wait to feel it; you act, and the feeling sometimes follows. The first lie of cynicism is that it is more intelligent than hope. It is not. It is just less brave. Cynicism never has to be wrong, because it predicts the worst, and the worst, in any given moment, is a permanent option. Hope, predicting more, risks more. The arithmetic of risk has always favored hiding. The arithmetic of life has not.\n\nAt the practical level, the discipline of hope means refusing to let your imagination be colonized. Pay attention to what you take in. Notice what voices, sources, and feeds train you toward the conviction that nothing matters and nothing will ever change. Notice what voices, sources, and feeds train you toward small, real action. Tend the latter the way you would tend a small fire on a cold night. Do not be self-righteous about it. Just keep it lit.\n\nThe practice is not difficult to articulate. It is difficult to keep. Some days the wind comes in and the fire goes out and you have to start it again. You start it again. There is no other technology.",
      zh: "有一种气质，自称『现实』，其实是『犬儒』。它以为自己是对世界清醒——其实不是。它在做的，比现实主义容易得多：它提前投降，以免日后失望。希望相反——它是一种纪律。它不带保险地承诺。\n\n真正的希望不是『事情会变好』的信念。它是『不论事情如何变化，我的人生都意味着什么——所以不妨当作如此去活』的信念。捷克作家瓦茨拉夫·哈维尔——剧作家、囚徒、最终的总统——在让他足以崩溃的政权下坐过多年牢，之后这样定义希望。他没说情况会变好。他说：即便不会——我此刻在做的事，仍值得做。\n\n这一种希望——不是感觉，而是姿态——以全身去采取的姿态。你不是等到有这感觉才行动；你行动——有时感觉随后才来。犬儒主义的第一个谎是『它比希望更聪明』。并不。它只是不如希望勇敢。犬儒永远不必出错——因为它预测最坏的，而最坏的，在任何时刻都是一个常驻选项。希望预测得更多——也冒得更多。风险的算术总是利于躲藏——人生的算术从来不是。\n\n在实践层面，希望的纪律意味着——不要让你的想象被殖民。留意你摄入的东西。哪些声音、来源、信息流，把你训练向『一切无所谓、永不会变』的信念？哪些训练你向小而真的行动？像在寒夜守一小堆火那样守住后者。不必为此自得——只要把它点着。\n\n做法不难说——难的是守。有些日子风灌进来火灭了——你只能重新点起。重新点起。没有别的技术。",
    },
    questions: [
      { en: "Where in your life are you mistaking cynicism for realism?", zh: "你哪里把犬儒误认作现实？" },
      { en: "What would 'tending the small fire' look like this week, in concrete terms?", zh: "本周『守住小火』，具体看上去是什么样？" },
      { en: "Whose voice or feed has been colonizing your imagination?", zh: "谁的声音或信息流，正在殖民你的想象？" },
    ],
  },
  {
    id: "e003",
    title: { en: "Love as Attention", zh: "爱即注意" },
    subtitle: { en: "What we look at long enough, we love.", zh: "凡我们看得够久之物，便会爱上。" },
    themeId: "love",
    readingMin: 6,
    body: {
      en: "There is a definition of love I keep returning to, which is Simone Weil's: 'attention is the rarest and purest form of generosity'. She did not say it was about feeling. She did not say it was about chemistry. She said it was about looking, and looking long enough that the other person becomes more real than your idea of them.\n\nMost love affairs collapse not because of disagreement but because of inattention. We stop seeing the actual person. We start seeing the figure we constructed in our head three years ago, lightly updated for current events. The figure is convenient. It does not surprise us. It does not make us feel small. The actual person is inconvenient — they keep changing — and so we trade them in for the figure and call it stability. It is a quiet kind of betrayal, and it almost always begins long before either party notices.\n\nAttention is reversible. The practice of seeing again is older than therapy and cheaper than therapy and at least as effective in many cases. It begins with an honest question: when did I last see this person? Not look at — see. When did I last let them be different from yesterday? When did I last sit across from them as if I were meeting them for the first time?\n\nThe surprising thing about returning attention to a person you love is that you almost always like what you find. The person has continued to grow whether you watched or not. They have new chambers in them. They have new griefs. They have learned things they did not know last year. The figure you had been carrying around is a smaller version. You begin to see how much of them you had been missing.\n\nThis is not romantic in the dramatic sense. It is romantic in the deeper sense: it makes the world larger. Pay attention to what you love. Eventually you discover that what you have loved is the act of paying attention itself.",
      zh: "我一再回到一个关于爱的定义，是西蒙娜·薇依的——『注意是最稀有、也最纯粹的慷慨』。她没说爱是关于感觉。她没说爱是关于化学反应。她说爱是关于看——看得足够久，久到对方变得比你脑中关于他们的概念更真实。\n\n多数情感的崩塌不在于争吵，而在于失神。我们不再看见真实的那个人——我们看见的，是三年前在心里搭出的人形，再略加更新。这人形很方便：它不会让我们意外，不会让我们觉得自己小。真实的那个人不便——他们一直在变——于是我们以人形取代真人，称之为『稳定』。这是一种安静的背叛，且几乎总是早在双方察觉之前便已开始。\n\n注意是可逆的。『再次看见』这一修行——比心理治疗古老，比心理治疗便宜，且许多时候同样有效。它从一个诚实的问题开始——我上次看见这个人是什么时候？不是『看到』——是『看见』。我上次允许他们与昨日不同——是什么时候？我上次坐到他们对面，像第一次见面那样——是什么时候？\n\n把注意送回一个你爱的人身上时，让人惊讶的是——你几乎总是喜欢你看见的。无论你看不看，那个人一直在长。他们身上有新房间。他们有新的哀伤。他们今年学到了去年还不知道的事。你一直随身带的那个『人形』——是一个更小的版本。你开始看见你错过了他们多少。\n\n这不是戏剧意义上的浪漫——这是更深处的浪漫：它让世界变大。注意你所爱之物。最终你发现：你一直爱的，是『注意』这件事本身。",
    },
    questions: [
      { en: "Who in your life have you been seeing as a figure rather than a person?", zh: "你身边谁——你一直把他们当人形而非人在看？" },
      { en: "What might you find if you sat across from them as if for the first time?", zh: "若像初见那样坐到他们对面，你会发现什么？" },
      { en: "Where else have you traded living complexity for convenient stability?", zh: "你还有哪里——以方便的稳定，换走了活生生的复杂？" },
    ],
  },
  {
    id: "e004",
    title: { en: "On Failing in Public", zh: "论当众失败" },
    subtitle: { en: "What you actually have to lose, and what you don't.", zh: "你真正会失去的，和你其实不会失去的。" },
    themeId: "success",
    readingMin: 6,
    body: {
      en: "Most of what we are afraid to do, we are afraid to do because of what other people might think. The fear is real, but it is doing arithmetic on a smaller life than the one available to us.\n\nThe shape of the fear is this: I will try the thing, the thing will not work, and then everyone will know. The 'everyone' part is doing most of the heavy lifting. Examined closely, 'everyone' turns out to be roughly six people whose opinion you cannot stop weighing, and most of them aren't paying as much attention as you think. The audience you are performing for is much smaller than the show you are putting on. And the cost of not putting on the show — the actual cost, paid in the currency of your one life — is much larger than the cost of being judged by six distracted observers.\n\nThis is not a pep talk. This is arithmetic. Add up what you do not do because someone might think badly of you. Multiply by years. The total is shocking. People look back, late in life, and what they regret is rarely what they tried. It is what they did not try because of what someone might have thought.\n\nThe practice, then, is to fail in public on purpose, in small ways, to inoculate yourself. Submit the thing. Send the thing. Ask the thing. Notice that the social fabric does not collapse. Notice that the people whose opinion of you actually matters do not actually mind, and the people whose opinion of you you have been hoarding don't matter as much as you thought. Most importantly, notice that you survive — that the version of you you were afraid would die when judged turns out to be something more durable than that.\n\nWhat we are protecting, when we hide, is rarely worth what we are paying to protect it. There is a quieter and braver version of you available, and it is on the other side of being seen.",
      zh: "我们害怕去做的事——多半因为别人怎么看而害怕。这恐惧是真——但它在用一份比『我们其实可以有的人生』更小的人生算账。\n\n这恐惧的形状是这样：我去试，试了不成，然后所有人都会知道。『所有人』担起了大部分重量——细看之下，『所有人』不过是大约六个你停不下衡量他们看法的人，而其中大多数并没有像你想象那样在看你。你为之表演的观众，远比你正在演的戏小。而不演这场戏的代价——以你这一辈子作币种付的实际代价——远大于被六个分神的旁观者评判的代价。\n\n这不是打鸡血。这是算账。把你因『别人会怎么想』而没去做的事加起来，乘以年——总数惊人。临老时人回头看——他们后悔的，很少是试过的；多是『因怕别人怎么想而没去试』的。\n\n所以这练习是——故意地、小幅地、当众失败，给自己接种。把那东西交上去。把那条信息发出去。把那句话问出来。注意社会的织物没有崩。注意——意见对你真正要紧的人，并不在意；那些你一直收藏其看法的人——并不像你想的那样要紧。最重要的——注意你活了下来；你曾以为『被人评判时会死掉』的那一版你——其实比那耐用得多。\n\n我们躲藏时所保护的——很少配得上我们为保护它付出的代价。还有一个更安静、更勇敢的你——它在『被看见』的另一边等。",
    },
    questions: [
      { en: "What have you not tried because of who might see?", zh: "因为怕谁看见——你没去试什么？" },
      { en: "Whose opinion are you weighing more than it deserves?", zh: "谁的看法——你给的分量超过了它应得？" },
      { en: "What is one small public failure you could schedule this week?", zh: "本周你可以为自己『安排』哪一次小小的当众失败？" },
    ],
  },
];
