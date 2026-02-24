import type { MysticTheme, MysticThemeVisual } from './types';

/** Default 10 mystic themes — uniform fashion philosophy */
export const DEFAULT_THEMES: MysticTheme[] = [
  { id: 'wuxing', name: '五行', icon: '☯', color: 'from-emerald-500 to-teal-600',
    question: '如果你的團隊是一種自然元素（水、火、木、金、土），你覺得是哪一種？為什麼？' },
  { id: 'aura', name: '氣場', icon: '✦', color: 'from-violet-500 to-purple-600',
    question: '客人走進你們公司的第一秒，你希望他們感受到什麼？像走進森林？像走進圖書館？' },
  { id: 'yinyang', name: '陰陽', icon: '☰', color: 'from-slate-600 to-slate-800',
    question: '你覺得你們的制服應該「說話大聲」還是「沈默有力」？是鋒芒畢露還是深藏不露？' },
  { id: 'synesthesia', name: '通感', icon: '🎵', color: 'from-amber-500 to-orange-600',
    question: '如果你們的制服有聲音，是大提琴的沈穩、鋼琴的清脆、還是長笛的輕盈？' },
  { id: 'solar', name: '節氣', icon: '☀', color: 'from-sky-400 to-blue-600',
    question: '一年之中，你覺得哪個季節最能代表你們公司的精神？那個季節的空氣聞起來像什麼？' },
  { id: 'chakra', name: '能量', icon: '◎', color: 'from-rose-500 to-pink-600',
    question: '你們的員工穿上制服後，最需要被激發的是什麼？自信？溝通力？同理心？還是安定感？' },
  { id: 'fengshui', name: '風水', icon: '🏯', color: 'from-yellow-500 to-amber-600',
    question: '你們的工作空間是什麼氛圍？冷調科技感？溫暖木質調？明亮通透？還是沈穩厚重？' },
  { id: 'hexagram', name: '易經', icon: '䷊', color: 'from-indigo-600 to-blue-800',
    question: '如果只能用兩個字形容理想的制服氣質，你會說什麼？（例：溫柔、銳利、沈穩、活潑...）' },
  { id: 'golden', name: '比例', icon: '🌀', color: 'from-teal-500 to-cyan-600',
    question: '你希望別人看你們團隊的第一眼注意到什麼？整體的統一感？某個精緻的細節？還是顏色的衝擊？' },
  { id: 'chord', name: '共振', icon: '♫', color: 'from-fuchsia-500 to-purple-600',
    question: '你的客戶在和你們互動之後，帶走的「餘韻」應該是什麼感覺？安心？期待？信賴？還是驚喜？' },
];

/** Follow-up visual configs (slightly deeper gradients) */
export const FOLLOW_UP_VISUALS: Record<string, MysticThemeVisual> = {
  'wuxing':      { icon: '☯', color: 'from-emerald-600 to-teal-700' },
  'aura':        { icon: '✦', color: 'from-violet-600 to-purple-700' },
  'yinyang':     { icon: '☰', color: 'from-slate-700 to-slate-900' },
  'synesthesia': { icon: '🎵', color: 'from-amber-600 to-orange-700' },
  'solar':       { icon: '☀', color: 'from-sky-500 to-blue-700' },
  'chakra':      { icon: '◎', color: 'from-rose-600 to-pink-700' },
  'fengshui':    { icon: '🏯', color: 'from-yellow-600 to-amber-700' },
  'hexagram':    { icon: '䷊', color: 'from-indigo-700 to-blue-900' },
  'golden':      { icon: '🌀', color: 'from-teal-600 to-cyan-700' },
  'chord':       { icon: '♫', color: 'from-fuchsia-600 to-purple-700' },
};
