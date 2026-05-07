import type { Bilingual } from "./themes";

export type Value = { id: string; name: Bilingual };

export const VALUES: Value[] = [
  { id: "honesty",       name: { en: "Honesty",        zh: "诚实" } },
  { id: "courage",       name: { en: "Courage",        zh: "勇气" } },
  { id: "compassion",    name: { en: "Compassion",     zh: "慈悲" } },
  { id: "freedom",       name: { en: "Freedom",        zh: "自由" } },
  { id: "loyalty",       name: { en: "Loyalty",        zh: "忠诚" } },
  { id: "creativity",    name: { en: "Creativity",     zh: "创造" } },
  { id: "curiosity",     name: { en: "Curiosity",      zh: "好奇" } },
  { id: "discipline",    name: { en: "Discipline",     zh: "纪律" } },
  { id: "growth",        name: { en: "Growth",         zh: "成长" } },
  { id: "service",       name: { en: "Service",        zh: "服务" } },
  { id: "family",        name: { en: "Family",         zh: "家庭" } },
  { id: "friendship",    name: { en: "Friendship",     zh: "友谊" } },
  { id: "justice",       name: { en: "Justice",        zh: "正义" } },
  { id: "humility",      name: { en: "Humility",       zh: "谦卑" } },
  { id: "patience",      name: { en: "Patience",       zh: "耐心" } },
  { id: "playfulness",   name: { en: "Playfulness",    zh: "玩心" } },
  { id: "beauty",        name: { en: "Beauty",         zh: "美" } },
  { id: "simplicity",    name: { en: "Simplicity",     zh: "简朴" } },
  { id: "solitude",      name: { en: "Solitude",       zh: "独处" } },
  { id: "community",     name: { en: "Community",      zh: "群体" } },
  { id: "spirituality",  name: { en: "Spirituality",   zh: "灵性" } },
  { id: "knowledge",     name: { en: "Knowledge",      zh: "知识" } },
  { id: "craft",         name: { en: "Craftsmanship",  zh: "匠心" } },
  { id: "responsibility",name: { en: "Responsibility", zh: "责任" } },
  { id: "adventure",     name: { en: "Adventure",      zh: "冒险" } },
  { id: "stability",     name: { en: "Stability",      zh: "稳定" } },
  { id: "presence",      name: { en: "Presence",       zh: "在场" } },
  { id: "nature",        name: { en: "Nature",         zh: "自然" } },
  { id: "health",        name: { en: "Health",         zh: "健康" } },
  { id: "peace",         name: { en: "Peace",          zh: "宁静" } },
  { id: "kindness",      name: { en: "Kindness",       zh: "善意" } },
  { id: "integrity",     name: { en: "Integrity",      zh: "正直" } },
];

export const LIFE_AREAS: { id: string; name: Bilingual }[] = [
  { id: "health",        name: { en: "Health",            zh: "健康" } },
  { id: "relationships", name: { en: "Close relationships", zh: "亲密关系" } },
  { id: "work",          name: { en: "Work / Vocation",     zh: "工作／志业" } },
  { id: "money",         name: { en: "Money",               zh: "财务" } },
  { id: "growth",        name: { en: "Growth & Learning",   zh: "成长与学习" } },
  { id: "play",          name: { en: "Play & Recreation",   zh: "玩与休闲" } },
  { id: "spirit",        name: { en: "Inner / Spiritual",   zh: "内在／灵性" } },
  { id: "service",       name: { en: "Contribution",        zh: "贡献" } },
];
