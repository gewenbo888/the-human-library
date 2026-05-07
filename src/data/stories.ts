import type { Bilingual } from "./themes";

export type Story = {
  id: string;
  category: "first" | "transition" | "challenge" | "triumph";
  title: Bilingual;
  body: Bilingual;          // 2-3 paragraphs
  emotionTags: string[];    // emotions ids
  readingMin: number;
};

export const STORIES: Story[] = [
  {
    id: "s001",
    category: "first",
    title: { en: "The First Goodbye", zh: "第一次的告别" },
    body: {
      en: "She was seven, and the dog was old, and her father said it would be tomorrow. She lay on the kitchen floor for an hour with her cheek against his ribs to feel him breathe. She still remembers the rise and fall, more clearly than the funeral the next year for her grandmother — because that was the first time she understood that loving anything meant agreeing in advance to lose it.\n\nWhat surprised her, decades later, was that the agreement turned out to be worth signing. She would sign it again. She has signed it again. Each time, she remembers the kitchen floor, and that rib cage rising, and the great gift of having gotten to be there for it.",
      zh: "她七岁，狗已老，父亲说就在明天。她在厨房地板上躺了一小时，脸贴着它的肋骨，去感受它的呼吸。她记得那起伏——比第二年祖母的葬礼还清楚——因为那是她第一次明白：爱任何事物，意味着你提前同意会失去它。\n\n几十年后让她惊讶的是——这份合同，事后看来值得签。她会再签一次。她已经再签了。每一次，她都想起那块厨房地板、那起伏的肋廓——以及曾在那里、看着这一切发生的，巨大馈赠。",
    },
    emotionTags: ["grief", "love"],
    readingMin: 2,
  },
  {
    id: "s002",
    category: "first",
    title: { en: "The First Time He Spoke Up", zh: "他第一次开口" },
    body: {
      en: "He was sixteen at a dinner where his uncle made a joke at his cousin's expense and the room laughed. The cousin smiled the small smile of someone deciding she was fine. He had laughed at this joke before. This time he didn't. He said, quietly, 'That's not funny.' The room got very still.\n\nFor years afterward he replayed the silence and the awkward minute that followed and his uncle's hand on the back of his neck on the way out, half-affectionate, half-warning. But what he replays most is the look on his cousin's face — surprise, then relief, then something like the first dawn of being defended. He did not get every brave moment right after that. But he had located the muscle.",
      zh: "他十六岁，那个晚上的饭桌，叔叔拿表妹开玩笑，全屋大笑。表妹露出『没事啦』的小小笑容。他从前也跟着笑过——这一次他没笑。他低声说了一句：『不好笑。』屋子顿时安静。\n\n之后许多年，他都在脑中重播那阵寂静、随后那尴尬的一分钟、临走时叔叔搭在他后颈上半亲昵半警告的手。但他重播得最多的，是表妹的表情——先是惊讶，再是松一口气，再是一种『第一次被人替自己说话』的微光。他后来并非每次都做得对——但那块肌肉，他已经找到了。",
    },
    emotionTags: ["fear", "love"],
    readingMin: 2,
  },
  {
    id: "s003",
    category: "transition",
    title: { en: "The Country She Left", zh: "她离开的那个国家" },
    body: {
      en: "She came with one suitcase and a name no one in the new country could pronounce. For the first year she answered to a version of herself that was not quite hers — a slightly louder vowel, a softer consonant, a smile that meant 'I'm sorry I'm not making sense yet'. She wrote letters home for six months and then stopped. The home she wrote to was already a memory.\n\nWhat no one tells you about leaving a country is that you don't leave once. You leave again every time someone asks you where you're from and the answer takes a paragraph. You leave again every time your mother tongue cracks open something the new tongue can't translate. The unexpected gift is that you become two-eyed: you can see what locals can't see, because you weren't born blind to it. You can also see what you couldn't see at home, because distance gave you a face.",
      zh: "她带着一个手提箱、一个新国家无人念得对的名字而来。头一年，她应着一个不太是自己的自己——元音稍响、辅音稍软、微笑里写着『抱歉我还没说清楚』。她回家写了半年信，然后停了。她写信给的那个家——已经只是一段记忆。\n\n没人告诉你的是：离开一个国家——你不是只离开一次。每当有人问你『你从哪儿来？』，而答案要一整段——你便又离开一次。每当母语在你心里炸裂出一件新的语言无法译出之物——你便又离开一次。意外的礼物是：你长出了两双眼。你能看到本地人看不到的——因为你不是天生地看不见它。你也能看到当年在家看不到的——因为距离，给了你一张脸。",
    },
    emotionTags: ["longing", "hope"],
    readingMin: 3,
  },
  {
    id: "s004",
    category: "transition",
    title: { en: "Becoming a Father at Forty", zh: "四十岁成为父亲" },
    body: {
      en: "He had thought he'd be ready by now. He was, in the way men of forty often confuse competence with readiness. The baby was placed on his chest and he understood, in a single inarticulate heartbeat, that everything he had built — the career, the language he'd been so proud of, the hard-won inner steadiness — was now scaffolding for something else. Not him. Her.\n\nThe surrender wasn't the relinquishing of self he'd feared. It was simpler than that. It was the redirection of a current. He had been a river running to nowhere in particular. Now there was a sea.",
      zh: "他以为四十岁该准备好了。他确实——以四十岁男人常把『胜任』与『准备好』搞混的方式——准备好了。婴儿被放到他胸前，他在那一记无以言表的心跳里明白：他建起的一切——事业、那门让他自豪的语言、那份硬挣回来的内在平稳——如今都成了脚手架，搭起的并非他自己，而是她。\n\n他原本害怕的『让出自我』并未发生。事比那简单——只是水流改了向。他原是一条无所归之河，如今——他有了海。",
    },
    emotionTags: ["love", "awe"],
    readingMin: 2,
  },
  {
    id: "s005",
    category: "challenge",
    title: { en: "The Year of the Diagnosis", zh: "诊断书的那一年" },
    body: {
      en: "She had a name for it now, which was more useful than she'd expected. The name made it possible to look at it. The name gave her doctors and treatments and other people who had it too — strangers in waiting rooms who became, briefly, her closest companions, because they understood what no one else had vocabulary for.\n\nThe year she stopped saying 'why me' was the year she got better. Not because the body got better — that was unrelated, and also slower. But because she stopped paying interest on a question that had no answer. The question had been heavy. Setting it down freed both her hands. With her hands free she found she could hold other things: her partner's hand, a book, a cup of tea in the morning that was warm and had no opinion about her prognosis.",
      zh: "如今它有名字了——这件事比她预想的有用。有名字，便能正视。有名字，便有医生、有疗法、有同病的他人——候诊室里短暂的最亲之人，因为他们懂没有人有词语去懂的事。\n\n她停止问『为什么是我』那年——是她好起来的那年。不是身体好起来——那是另一回事，也更慢。而是因为她停止为一个无解之问付利息。那问题很重——放下它，两只手便都空了。空着的手，她发现可以拿别的：伴侣的手、一本书、晨起那杯不对她的预后发表意见的、温热的茶。",
    },
    emotionTags: ["fear", "hope", "grief"],
    readingMin: 3,
  },
  {
    id: "s006",
    category: "challenge",
    title: { en: "The Letter He Didn't Send", zh: "他没寄出的那封信" },
    body: {
      en: "It was to his father, and it was twelve pages, and it took him forty years to write. Some of those pages he had been writing since he was nine years old, on the inside of his eyelids, before sleep. Putting them on actual paper — that took a therapist and two divorces and watching his own son look up at him with the same complicated face he must have made at his own father.\n\nHe didn't send it. His father had been dead seven years by then. He read it to the empty kitchen instead, on a Tuesday morning, with the radio off. When he was done, he took the pages outside and burned them in the steel bowl he used for grilling, and he stood there until they were ash. He cried in a way he had never cried in his life — not for the loss of his father but for the loss of the years he had spent waiting for his father to be different. He went inside and made coffee. The world was where he had left it. Inside him, something had finally been said.",
      zh: "是给父亲的——十二页——他花了四十年才写完。其中某些页，他从九岁起就在睡前的眼皮内侧写过。落到真正的纸上——花了一位心理治疗师、两次离婚，以及看着自己儿子用一种一定与他当年一样复杂的脸抬头看他。\n\n他没寄。那时父亲已去世七年。他在某个周二的早晨，对着空无一人的厨房念给空气听，收音机关着。读完，他把纸拿到外面，在那只他用来烤肉的钢盆里烧掉，站着直到它们成灰。他哭得这一辈子都没哭过那样——不是哭失去父亲，是哭那些他用来等父亲变成另一个人的年月。他进屋煮了咖啡。世界还在他离开它的地方——他心里某件事——终于被说了出来。",
    },
    emotionTags: ["grief", "love"],
    readingMin: 3,
  },
  {
    id: "s007",
    category: "triumph",
    title: { en: "The Quiet Win", zh: "安静的胜" },
    body: {
      en: "There was no announcement. No one applauded. He simply got up at 5:30 a.m. for the four hundredth morning in a row and sat down at his desk and wrote the sentence that finished the thing he had been failing to finish for nine years. Then he made breakfast. The triumph was so quiet it almost slipped past him. Most triumphs are like this — they look exactly like Tuesday.",
      zh: "没有公告，没有掌声。他只是连着第四百个早晨在五点半起床，坐到桌前，写出那句让他九年没写完的事终于写完的句子。然后他做了早饭。这胜利安静得几乎被他错过——大多数胜利都这样，长得跟一个普通的周二一模一样。",
    },
    emotionTags: ["joy"],
    readingMin: 1,
  },
  {
    id: "s008",
    category: "triumph",
    title: { en: "The Rescue", zh: "营救" },
    body: {
      en: "The rescue was of herself, and it was conducted slowly, over the course of a year, while everyone she knew thought everything was fine. She moved out, alone. She got a job no one in her family understood. She made a friend who didn't know any of her old story. She stopped explaining. She bought a small lamp she liked. She slept through the night for the first time since she was twenty-two.\n\nShe did not recognize, until later, that this was the rescue. It looked, from the inside, like ordinary life. That, she came to understand, was the point. The most heroic version of her life was the one in which heroism was no longer required.",
      zh: "营救——她营救的是自己。她用了一整年，慢慢做完，期间她身边的人都以为一切如常。她搬了出来，自己一个人。她找了一份家里人没有人懂的工作。她交了一个不知道她任何旧事的朋友。她不再解释。她买了一盏她喜欢的小台灯。从二十二岁起第一次——一夜睡到天亮。\n\n要到后来，她才认出这是营救。从里面看——它就像寻常生活。她渐渐明白：那正是关键。她人生最英勇的版本，是再也不需要英勇的那一版。",
    },
    emotionTags: ["hope", "joy"],
    readingMin: 2,
  },
];

export const STORY_CATEGORIES: { id: Story["category"]; name: { en: string; zh: string } }[] = [
  { id: "first",      name: { en: "First Times",   zh: "初体验" } },
  { id: "transition", name: { en: "Transitions",   zh: "过渡" } },
  { id: "challenge",  name: { en: "Challenges",    zh: "挑战" } },
  { id: "triumph",    name: { en: "Triumphs",      zh: "胜利" } },
];
