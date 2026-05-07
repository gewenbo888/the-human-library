import type { Bilingual } from "./themes";

export type Practice = {
  id: string;
  kind: "morning" | "meditation" | "stoic" | "memorize" | "evening";
  title: Bilingual;
  duration: number;            // minutes
  body: Bilingual;             // 1-2 paragraph instruction
};

export const PRACTICES: Practice[] = [
  {
    id: "p001",
    kind: "morning",
    title: { en: "The Three-Line Morning", zh: "三行的清晨" },
    duration: 4,
    body: {
      en: "Before checking your phone, write three lines on paper: (1) one specific gratitude from yesterday; (2) one intention for today, written as a verb; (3) one person you'll be kind to today, named. Keep it short. Keep it daily. The compounding is the practice.",
      zh: "在拿手机之前，在纸上写三行：(1)昨日具体的一份感谢；(2)今日的一个意图——以动词起句；(3)今日要善待的一个人——写出名字。短就好。日日如此。复利，便是修行。",
    },
  },
  {
    id: "p002",
    kind: "morning",
    title: { en: "The Stoic Premeditation", zh: "斯多葛的预想" },
    duration: 3,
    body: {
      en: "Sit upright. Imagine the day ahead. Picture, calmly, the small irritations that will likely happen: the rude email, the traffic, the unmet expectation. Decide now how you will meet each one. The Stoics called this premeditatio malorum — not pessimism, but preparation. You aren't expecting the worst. You are refusing to be ambushed by it.",
      zh: "端坐。想象今日。平静地预想可能出现的小烦扰：那封无礼的邮件、堵车、未达的期望。此刻便决定你将如何回应每一桩。斯多葛派称此为 premeditatio malorum——不是悲观，是预备。你不是在期待最坏，是拒绝被它伏击。",
    },
  },
  {
    id: "p003",
    kind: "meditation",
    title: { en: "Box Breathing", zh: "盒式呼吸" },
    duration: 5,
    body: {
      en: "Used by Navy SEALs and Tibetan monks. Inhale for 4, hold for 4, exhale for 4, hold for 4. Repeat for five minutes. The hold is the active ingredient — it tells the nervous system you are safe. After three rounds the body usually agrees.",
      zh: "海豹突击队与藏地僧侣都用。吸气 4 秒、屏息 4 秒、呼气 4 秒、再屏息 4 秒——共五分钟。屏息是关键——它告诉神经系统：你是安全的。三轮之后，身体通常同意。",
    },
  },
  {
    id: "p004",
    kind: "meditation",
    title: { en: "The Loving-Kindness Round", zh: "慈心之轮" },
    duration: 7,
    body: {
      en: "Sit. Bring to mind, one at a time: yourself, a person you love easily, a neutral acquaintance, a person who is hard for you, all beings. For each, silently say: may you be safe; may you be at ease; may you be loved. Move on when ready. The hard one is the practice. Do not expect to feel anything in particular. Do it anyway.",
      zh: "坐。逐一在心中浮现：自己；一个易爱之人；一个普通熟人；一个让你为难之人；一切众生。对每一个人默念：愿你平安；愿你安心；愿你被爱。准备好了便往下。难的那一个，正是修行。不必期待感受出什么——做就好。",
    },
  },
  {
    id: "p005",
    kind: "stoic",
    title: { en: "The Dichotomy", zh: "控制之分" },
    duration: 4,
    body: {
      en: "Take whatever is troubling you. Draw two columns. Column A: what is in your control. Column B: what is not. Be ruthless and accurate. Most things in B will surprise you with their being in B. Then attend only to A. Epictetus' two-thousand-year-old technology still works because the human nervous system has not been updated since.",
      zh: "取一桩此刻困扰你的事。画两栏。A：在我控制之内的；B：不在我控制之内的。要狠、要准。多半的事会让你惊讶——其实在 B。之后——只照看 A。爱比克泰德两千年的技术还管用——因为人类的神经系统至今没换版本。",
    },
  },
  {
    id: "p006",
    kind: "stoic",
    title: { en: "Negative Visualization", zh: "负向观想" },
    duration: 4,
    body: {
      en: "Spend a few minutes vividly imagining you have lost something you currently have: a loved one, a sense, a freedom. Don't dwell — just enough to feel its absence. Then return. The thing you have, you have more clearly. This is not morbid. This is the cure for taking what you have for granted, which is the most expensive habit a person can have.",
      zh: "用几分钟，鲜活地想象自己已失去某件你此刻拥有的——某个所爱、某种感觉、某项自由。莫久留——只要足以感到它的缺席。然后回来。你所有之物，将更清晰地为你所有。这并不阴森——这是治『把所有当作理所当然』的药；而那是一个人最昂贵的习惯。",
    },
  },
  {
    id: "p007",
    kind: "evening",
    title: { en: "The Stoic Review", zh: "斯多葛的复盘" },
    duration: 8,
    body: {
      en: "Three questions, in order: What did I do badly today? What did I do well? What can I do better tomorrow? Marcus Aurelius did this every night. Be honest but not punitive. The mind responds better to a fair audit than to a hostile one.",
      zh: "依序三问：今日我做得不好的——是什么？做得好的——是什么？明日可改的——是什么？马可·奥勒留每晚如此。要诚实，但莫苛刻。心智对一份公正的审计——比对一份敌意的——回应更好。",
    },
  },
  {
    id: "p008",
    kind: "memorize",
    title: { en: "One Quote a Week", zh: "每周一句" },
    duration: 5,
    body: {
      en: "Choose one quote that struck you. Write it on a small card. Carry it in your wallet for one week. Read it three times a day, ideally before transitions: morning to work, work to home, before sleep. By the end of the week it will live in you, available without the card. After a year you will have fifty-two of them, and you will have learned them not as facts but as friends.",
      zh: "选一句打动你的话。抄在小卡片上。一周随身放在钱包。一日读三次——最好在过渡处：早上去工作前、下班前、睡前。一周之后，它会住在你身体里——不必卡片也能取出。一年后你便有了五十二位——你会发现你不是把它们记成事实，而是认成朋友。",
    },
  },
];
