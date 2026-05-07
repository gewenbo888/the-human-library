export type Bilingual = { en: string; zh: string };

export type Theme = {
  id: string;
  name: Bilingual;
  blurb: Bilingual;
  hue: string; // hex accent
};

export const THEMES: Theme[] = [
  {
    id: "love",
    name: { en: "Love & Relationships", zh: "爱与关系" },
    blurb: { en: "The longest sentence the species ever wrote.", zh: "人类写下的最长的句子。" },
    hue: "#d35462",
  },
  {
    id: "death",
    name: { en: "Death & Mortality", zh: "死亡与终结" },
    blurb: { en: "What lends every other moment its weight.", zh: "赋予一切瞬间以分量的事物。" },
    hue: "#7d6c8a",
  },
  {
    id: "purpose",
    name: { en: "Purpose & Meaning", zh: "意义与方向" },
    blurb: { en: "Not found. Made.", zh: "不被发现，而被创造。" },
    hue: "#c89a3a",
  },
  {
    id: "suffering",
    name: { en: "Suffering & Resilience", zh: "苦难与韧性" },
    blurb: { en: "The forge that shapes us when we let it.", zh: "若不抵抗，它便是塑造我们的炉火。" },
    hue: "#9c4a2a",
  },
  {
    id: "success",
    name: { en: "Success & Failure", zh: "成败" },
    blurb: { en: "Two impostors, neither final.", zh: "两个假冒者，都非终局。" },
    hue: "#3d7a6f",
  },
  {
    id: "wisdom",
    name: { en: "Wisdom & Knowledge", zh: "智慧与知识" },
    blurb: { en: "Knowing the difference between the two.", zh: "辨别两者之差。" },
    hue: "#446ba0",
  },
  {
    id: "freedom",
    name: { en: "Freedom & Responsibility", zh: "自由与责任" },
    blurb: { en: "The price tag attached to every open door.", zh: "每一扇敞开之门所附的标价。" },
    hue: "#5a8c4a",
  },
  {
    id: "time",
    name: { en: "Time & Change", zh: "时间与变迁" },
    blurb: { en: "The current carrying everything, including you.", zh: "承载一切的水流——你也在其中。" },
    hue: "#8a7a5a",
  },
];

export type Era = {
  id: string;
  name: Bilingual;
  range: Bilingual;
};

export const ERAS: Era[] = [
  { id: "ancient", name: { en: "Ancient Wisdom", zh: "上古智慧" }, range: { en: "3000 BCE – 600 BCE", zh: "公元前 3000 – 600" } },
  { id: "classical", name: { en: "Classical Period", zh: "古典时期" }, range: { en: "600 BCE – 500 CE", zh: "公元前 600 – 公元 500" } },
  { id: "medieval", name: { en: "Medieval Thought", zh: "中世纪思想" }, range: { en: "500 – 1400", zh: "500 – 1400" } },
  { id: "renaissance", name: { en: "Renaissance & Enlightenment", zh: "文艺复兴与启蒙" }, range: { en: "1400 – 1800", zh: "1400 – 1800" } },
  { id: "modern", name: { en: "Modern Philosophy", zh: "现代哲学" }, range: { en: "1800 – 1950", zh: "1800 – 1950" } },
  { id: "contemporary", name: { en: "Contemporary Insights", zh: "当代洞见" }, range: { en: "1950 – present", zh: "1950 – 至今" } },
];
