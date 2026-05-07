import type { Bilingual } from "./themes";

export type Achievement = {
  id: string;
  year: number;          // negative = BCE
  domain: "science" | "art" | "philosophy" | "humanity";
  title: Bilingual;
  blurb: Bilingual;
  region: Bilingual;
};

export const ACHIEVEMENTS: Achievement[] = [
  { id: "a001", year: -3200, domain: "humanity",   title: { en: "Cuneiform writing",                      zh: "楔形文字" },                blurb: { en: "Sumer invents writing — and with it, history.", zh: "苏美尔发明文字——历史由此开始。" }, region: { en: "Mesopotamia", zh: "美索不达米亚" } },
  { id: "a002", year: -1700, domain: "humanity",   title: { en: "Code of Hammurabi",                      zh: "汉谟拉比法典" },             blurb: { en: "An eye for an eye — codified for the first time.", zh: "以眼还眼——首次成文。" }, region: { en: "Babylon", zh: "巴比伦" } },
  { id: "a003", year: -500,  domain: "philosophy", title: { en: "Buddha's Four Noble Truths",             zh: "佛陀的四圣谛" },             blurb: { en: "A diagnosis of why beings suffer, and a path out.", zh: "对众生何以受苦的诊断，及一条出路。" }, region: { en: "Northern India", zh: "北印度" } },
  { id: "a004", year: -399,  domain: "philosophy", title: { en: "Death of Socrates",                      zh: "苏格拉底之死" },             blurb: { en: "Drinks the hemlock rather than recant. Western philosophy begins in earnest.", zh: "宁饮毒堇也不撤回——西方哲学就此正式开始。" }, region: { en: "Athens", zh: "雅典" } },
  { id: "a005", year: -300,  domain: "science",    title: { en: "Euclid's Elements",                      zh: "欧几里得《几何原本》" },     blurb: { en: "Geometry as deduction. The first textbook still in use.", zh: "演绎之几何——一本至今仍在用的最早教材。" }, region: { en: "Alexandria", zh: "亚历山大" } },
  { id: "a006", year: 105,   domain: "humanity",   title: { en: "Paper invented by Cai Lun",             zh: "蔡伦改进造纸" },             blurb: { en: "Knowledge becomes portable. Civilizations diverge.", zh: "知识变得可携——文明就此分流。" }, region: { en: "Han China", zh: "汉朝中国" } },
  { id: "a007", year: 632,   domain: "philosophy", title: { en: "Quranic revelation completes",           zh: "古兰经启示完成" },           blurb: { en: "A new monotheistic civilization takes root.", zh: "一支新的一神文明就此落地。" }, region: { en: "Arabia", zh: "阿拉伯半岛" } },
  { id: "a008", year: 868,   domain: "humanity",   title: { en: "Earliest dated printed book",            zh: "现存最早有日期的印刷书" },   blurb: { en: "The Diamond Sutra — printed by woodblock 587 years before Gutenberg.", zh: "《金刚经》——比古腾堡早 587 年的雕版印刷。" }, region: { en: "Tang China", zh: "唐朝中国" } },
  { id: "a009", year: 1088,  domain: "humanity",   title: { en: "First university — Bologna",             zh: "第一所大学——博洛尼亚" },     blurb: { en: "Knowledge gets a permanent address.", zh: "知识有了固定的住址。" }, region: { en: "Italy", zh: "意大利" } },
  { id: "a010", year: 1455,  domain: "humanity",   title: { en: "Gutenberg Bible",                        zh: "古腾堡圣经" },               blurb: { en: "Movable type meets Europe. Within a generation, everything changes.", zh: "活字印刷遇上欧洲——一代人之后，万事皆变。" }, region: { en: "Germany", zh: "德国" } },
  { id: "a011", year: 1503,  domain: "art",        title: { en: "Mona Lisa",                              zh: "蒙娜丽莎" },                 blurb: { en: "Leonardo's smile — five hundred years and still doing the work.", zh: "达·芬奇的微笑——五百年仍在做工。" }, region: { en: "Florence", zh: "佛罗伦萨" } },
  { id: "a012", year: 1543,  domain: "science",    title: { en: "Copernican revolution",                  zh: "哥白尼革命" },               blurb: { en: "On the Revolutions of the Heavenly Spheres — Earth is no longer the center.", zh: "《天体运行论》——地球不再是中心。" }, region: { en: "Poland", zh: "波兰" } },
  { id: "a013", year: 1633,  domain: "science",    title: { en: "Galileo's recantation",                  zh: "伽利略撤回" },               blurb: { en: "Forced to deny heliocentrism. 'And yet it moves.'", zh: "被迫否认日心说——『可它还是在动。』" }, region: { en: "Rome", zh: "罗马" } },
  { id: "a014", year: 1687,  domain: "science",    title: { en: "Newton's Principia",                     zh: "牛顿《原理》" },             blurb: { en: "Universal laws of motion. Modern physics begins.", zh: "运动的普适定律——现代物理学就此开始。" }, region: { en: "England", zh: "英国" } },
  { id: "a015", year: 1776,  domain: "humanity",   title: { en: "U.S. Declaration of Independence",       zh: "美国独立宣言" },             blurb: { en: "Self-evident truths get written down.", zh: "不证自明的真理——被白纸黑字写下。" }, region: { en: "Philadelphia", zh: "费城" } },
  { id: "a016", year: 1789,  domain: "humanity",   title: { en: "Declaration of the Rights of Man",       zh: "人权宣言" },                 blurb: { en: "France codifies the rights of all citizens.", zh: "法国将公民之权利成文。" }, region: { en: "France", zh: "法国" } },
  { id: "a017", year: 1859,  domain: "science",    title: { en: "Origin of Species",                      zh: "物种起源" },                 blurb: { en: "Darwin links humans to all of life by descent.", zh: "达尔文以共同祖先把人类接入生命之树。" }, region: { en: "England", zh: "英国" } },
  { id: "a018", year: 1865,  domain: "humanity",   title: { en: "13th Amendment — abolition of slavery",  zh: "美国宪法第十三修正案——废奴" }, blurb: { en: "A long-overdue legal recognition.", zh: "迟来已久的法律承认。" }, region: { en: "United States", zh: "美国" } },
  { id: "a019", year: 1903,  domain: "science",    title: { en: "Powered flight — Wright brothers",      zh: "莱特兄弟动力飞行" },         blurb: { en: "12 seconds. 120 feet. The sky becomes ours.", zh: "十二秒、一百二十英尺——天空属于人类。" }, region: { en: "United States", zh: "美国" } },
  { id: "a020", year: 1905,  domain: "science",    title: { en: "Einstein's miracle year",                zh: "爱因斯坦奇迹年" },           blurb: { en: "Four papers in twelve months. Reality is rewritten.", zh: "十二个月内四篇论文——现实被重写。" }, region: { en: "Switzerland", zh: "瑞士" } },
  { id: "a021", year: 1928,  domain: "science",    title: { en: "Penicillin — Alexander Fleming",         zh: "弗莱明发现青霉素" },         blurb: { en: "An accidental mold that became the antibiotic age.", zh: "一团意外的霉——开启了抗生素时代。" }, region: { en: "England", zh: "英国" } },
  { id: "a022", year: 1948,  domain: "humanity",   title: { en: "Universal Declaration of Human Rights",  zh: "世界人权宣言" },             blurb: { en: "A bruised humanity writes itself a covenant.", zh: "一个受创的人类——为自己写下一份契约。" }, region: { en: "United Nations", zh: "联合国" } },
  { id: "a023", year: 1953,  domain: "science",    title: { en: "Discovery of DNA structure",             zh: "DNA 双螺旋结构" },           blurb: { en: "Watson, Crick, and the largely uncredited Franklin.", zh: "沃森、克里克——以及长期被忽略的富兰克林。" }, region: { en: "Cambridge", zh: "剑桥" } },
  { id: "a024", year: 1955,  domain: "humanity",   title: { en: "Rosa Parks refuses to move",             zh: "罗莎·帕克斯拒绝让座" },       blurb: { en: "One quiet sentence ignites a movement.", zh: "一句安静的话——点燃了一场运动。" }, region: { en: "Montgomery, AL", zh: "蒙哥马利市" } },
  { id: "a025", year: 1969,  domain: "science",    title: { en: "Moon landing",                           zh: "登月" },                     blurb: { en: "One small step. The species leaves home.", zh: "一小步——物种第一次离了家。" }, region: { en: "Tranquility Base", zh: "静海基地" } },
  { id: "a026", year: 1989,  domain: "humanity",   title: { en: "Fall of the Berlin Wall",                zh: "柏林墙倒塌" },               blurb: { en: "An iron divide gives way to a quiet hammer.", zh: "一道铁的分界——让位于一柄安静的锤。" }, region: { en: "Berlin", zh: "柏林" } },
  { id: "a027", year: 1990,  domain: "science",    title: { en: "Hubble Space Telescope launched",        zh: "哈勃望远镜升空" },           blurb: { en: "Humanity's eye is moved above the atmosphere.", zh: "人类的眼睛——被搬到大气之上。" }, region: { en: "Earth orbit", zh: "地球轨道" } },
  { id: "a028", year: 1991,  domain: "humanity",   title: { en: "World Wide Web public",                  zh: "万维网公开" },               blurb: { en: "Tim Berners-Lee gives it away free.", zh: "蒂姆·伯纳斯-李——免费送出。" }, region: { en: "CERN", zh: "欧核中心" } },
  { id: "a029", year: 2003,  domain: "science",    title: { en: "Human Genome sequenced",                 zh: "人类基因组测序完成" },        blurb: { en: "Three billion letters. The first complete read of ourselves.", zh: "三十亿个字母——人类第一次把自己读了一遍。" }, region: { en: "International", zh: "国际合作" } },
  { id: "a030", year: 2015,  domain: "science",    title: { en: "Gravitational waves detected",           zh: "引力波首次探测到" },          blurb: { en: "A century after Einstein predicted them.", zh: "比爱因斯坦的预言晚了一百年。" }, region: { en: "LIGO", zh: "LIGO" } },
];
