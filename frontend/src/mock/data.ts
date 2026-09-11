import type { CognateSet, LanguageFamily, LanguageBranch, FamilyDistributionEntry, RootBranchView } from '../types'

export const LANGUAGE_FAMILIES: LanguageFamily[] = [
  { id: 'ie', name: '印欧语系', color: '#3b82f6', languages: ['英语','法语','德语','西班牙语','俄语','拉丁语'], era: '公元前4000年' },
  { id: 'st', name: '汉藏语系', color: '#22c55e', languages: ['汉语','藏语','缅甸语'], era: '公元前4000年' },
  { id: 'aa', name: '亚非语系', color: '#f59e0b', languages: ['阿拉伯语','希伯来语'], era: '公元前6000年' },
  { id: 'ural', name: '乌拉尔语系', color: '#8b5cf6', languages: ['芬兰语','匈牙利语'], era: '公元前5000年' },
]

export const LANGUAGE_COLORS: Record<string, string> = {
  '英语': '#22d3ee', '法语': '#60a5fa', '德语': '#4ade80', '西班牙语': '#fb923c',
  '俄语': '#c084fc', '拉丁语': '#facc15', '汉语': '#f87171', '藏语': '#34d399',
  '缅甸语': '#a3e635', '阿拉伯语': '#fbbf24', '希伯来语': '#f472b6',
  '芬兰语': '#a78bfa', '匈牙利语': '#e879f9',
}

// 各语系内部的演化分支划分
export const FAMILY_BRANCHES: Record<string, LanguageBranch[]> = {
  ie: [
    { branch: '日耳曼', languages: ['英语', '德语'] },
    { branch: '罗曼', languages: ['法语', '西班牙语', '拉丁语'] },
    { branch: '斯拉夫', languages: ['俄语'] },
  ],
  st: [
    { branch: '汉语族', languages: ['汉语'] },
    { branch: '藏缅语族', languages: ['藏语', '缅甸语'] },
  ],
  aa: [
    { branch: '闪米特语族', languages: ['阿拉伯语', '希伯来语'] },
  ],
  ural: [
    { branch: '芬兰-乌戈尔', languages: ['芬兰语', '匈牙利语'] },
  ],
}

export const COGNATE_SETS: CognateSet[] = [
  { root: '*pṓds', meaning: '脚/足', languages: { '英语': 'foot', '法语': 'pied', '德语': 'Fuß', '西班牙语': 'pie', '俄语': 'ступня', '拉丁语': 'pēs' }, period: 'PIE', family: 'ie' },
  { root: '*mātér', meaning: '母亲', languages: { '英语': 'mother', '法语': 'mère', '德语': 'Mutter', '西班牙语': 'madre', '俄语': 'мать', '拉丁语': 'māter' }, period: 'PIE', family: 'ie' },
  { root: '*pṓtr', meaning: '父亲', languages: { '英语': 'father', '法语': 'père', '德语': 'Vater', '西班牙语': 'padre', '俄语': 'отец', '拉丁语': 'pater' }, period: 'PIE', family: 'ie' },
  { root: '*h₂épo', meaning: '水', languages: { '英语': 'aqua', '法语': 'eau', '德语': 'Au', '西班牙语': 'agua', '俄语': 'вода', '拉丁语': 'aqua' }, period: 'PIE', family: 'ie' },
  { root: '*dʰómos', meaning: '家', languages: { '英语': 'dome', '法语': 'maison', '德语': 'Dom', '西班牙语': 'domo', '俄语': 'дом', '拉丁语': 'domus' }, period: 'PIE', family: 'ie' },
  { root: '*wḗdr̥', meaning: '水/Water', languages: { '英语': 'water', '法语': 'eau', '德语': 'Wasser', '俄语': 'вода', '拉丁语': 'unda' }, period: 'PIE', family: 'ie' },
  { root: '*sol-', meaning: '太阳', languages: { '英语': 'sun', '法语': 'soleil', '德语': 'Sonne', '西班牙语': 'sol', '俄语': 'солнце', '拉丁语': 'sol' }, period: 'PIE', family: 'ie' },
  { root: '*luks-', meaning: '光/亮', languages: { '英语': 'light', '法语': 'lumière', '德语': 'Licht', '西班牙语': 'luz', '俄语': 'луч', '拉丁语': 'lux' }, period: 'PIE', family: 'ie' },
  { root: '*nokʷt-', meaning: '夜晚', languages: { '英语': 'night', '法语': 'nuit', '德语': 'Nacht', '西班牙语': 'noche', '俄语': 'ночь', '拉丁语': 'nox' }, period: 'PIE', family: 'ie' },
  { root: '*okʷ-', meaning: '眼睛', languages: { '英语': 'eye', '法语': 'oeil', '德语': 'Auge', '西班牙语': 'ojo', '俄语': 'oko', '拉丁语': 'oculus' }, period: 'PIE', family: 'ie' },
  { root: '*ed-', meaning: '吃', languages: { '英语': 'eat', '德语': 'essen', '俄语': 'есть', '拉丁语': 'edere' }, period: 'PIE', family: 'ie' },
  { root: '*ǵneh₃-', meaning: '知道', languages: { '英语': 'know', '德语': 'kennen', '西班牙语': 'conocer', '俄语': 'знать', '拉丁语': 'gnoscere' }, period: 'PIE', family: 'ie' },
  { root: '*h₃érō', meaning: '鹰', languages: { '英语': 'eagle', '法语': 'aigle', '德语': 'Adler', '西班牙语': 'águila', '拉丁语': 'aquila' }, period: 'PIE', family: 'ie' },
  { root: '*sker-', meaning: '切割', languages: { '英语': 'shear', '德语': 'scheren', '俄语': 'резать', '拉丁语': 'scindere' }, period: 'PIE', family: 'ie' },
  { root: '*gʷen-', meaning: '女人', languages: { '英语': 'queen', '德语': 'Frau', '俄语': 'жена' }, period: 'PIE', family: 'ie' },
  { root: '*s-ŋə', meaning: '我（第一人称）', languages: { '汉语': '吾', '藏语': 'nga', '缅甸语': 'nga' }, period: 'PST', family: 'st' },
  { root: '*mā', meaning: '母亲', languages: { '汉语': '妈', '藏语': 'a-ma', '缅甸语': 'a-mi' }, period: 'PST', family: 'st' },
  { root: '*rəm', meaning: '家/屋', languages: { '汉语': '家', '藏语': 'khyim', '缅甸语': 'im' }, period: 'PST', family: 'st' },
  { root: '*ʔimm-', meaning: '水', languages: { '阿拉伯语': 'māʾ', '希伯来语': 'mayim' }, period: 'Proto-Semitic', family: 'aa' },
  { root: '*ʔimm-', meaning: '母亲', languages: { '阿拉伯语': 'umm', '希伯来语': 'ēm' }, period: 'Proto-Semitic', family: 'aa' },
  { root: '*wete-', meaning: '水', languages: { '芬兰语': 'vesi', '匈牙利语': 'víz' }, period: 'Proto-Uralic', family: 'ural' },
  { root: '*nimi', meaning: '名字', languages: { '芬兰语': 'nimi', '匈牙利语': 'név' }, period: 'Proto-Uralic', family: 'ural' },
]

export function familyById(familyId: string): LanguageFamily | undefined {
  return LANGUAGE_FAMILIES.find(f => f.id === familyId)
}

// 语系分布：按语系归并该词根已证实的语言（数据集内每个词根通常只属一个语系）
export function familyDistribution(cs: CognateSet): FamilyDistributionEntry[] {
  const entries: FamilyDistributionEntry[] = []
  const familyIds = new Set([cs.family, ...LANGUAGE_FAMILIES.map(f => f.id)])
  familyIds.forEach(fid => {
    const family = familyById(fid)
    if (!family) return
    const languages = Object.entries(cs.languages)
      .filter(([lang, word]) => !!word && word !== '-' && family.languages.includes(lang))
      .map(([language, word]) => ({ language, word }))
    if (languages.length) entries.push({ familyId: fid, name: family.name, color: family.color, languages })
  })
  return entries
}

// 演化分支：按语系内分支结构呈现各语言的存活情况
export function rootBranches(cs: CognateSet): RootBranchView[] {
  return (FAMILY_BRANCHES[cs.family] || []).map(b => {
    const attested = b.languages
      .filter(lang => cs.languages[lang] && cs.languages[lang] !== '-')
      .map(language => ({ language, word: cs.languages[language] }))
    return {
      branch: b.branch,
      languages: b.languages,
      attested,
      coverage: b.languages.length ? attested.length / b.languages.length : 0,
    }
  })
}

export function buildGraph() {
  const nodes: any[] = []
  const links: any[] = []
  COGNATE_SETS.forEach((cs, ci) => {
    const rootId = 'root_' + ci
    nodes.push({ id: rootId, word: cs.root, language: 'Proto', meaning: cs.meaning, family: cs.family, era: '原始语' })
    Object.entries(cs.languages).forEach(([lang, word]) => {
      if (!word || word === '-') return
      const nid = ci + '_' + lang
      nodes.push({ id: nid, word, language: lang, meaning: cs.meaning, family: cs.family, era: '现代' })
      links.push({ source: rootId, target: nid, type: 'derived' })
    })
  })
  return { nodes, links }
}
