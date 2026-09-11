import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { COGNATE_SETS, LANGUAGE_FAMILIES, buildGraph, familyDistribution, rootBranches } from '../mock/data'
import type { CognateSet, FamilyDistributionEntry, RootBranchView } from '../types'
export { LANGUAGE_FAMILIES, COGNATE_SETS }

export interface PinnedRoot {
  cs: CognateSet
  distribution: FamilyDistributionEntry[]
  branches: RootBranchView[]
}

// 复合键：同形词根（如 *ʔimm- 兼表"水/母亲"）需要靠含义区分
export function rootKey(root: string, meaning: string) {
  return root + '|' + meaning
}

export const useEtymologyStore = defineStore('etymology', () => {
  const graph = ref(buildGraph())
  const selectedNode = ref<any>(null)
  const searchQuery = ref('')
  const selectedFamily = ref('all')
  // 双栏对比台：两个固定槽位，槽位 0 为空时直接占槽 0，保证始终并排展示
  const pinnedRoots = ref<(string | null)[]>([null, null])

  const filteredCognates = computed(() =>
    COGNATE_SETS.filter(cs => {
      const q = searchQuery.value.toLowerCase()
      const matchSearch = !q || cs.root.toLowerCase().includes(q) || cs.meaning.includes(q) || Object.values(cs.languages).some((w: string) => w.toLowerCase().includes(q))
      const matchFamily = selectedFamily.value === 'all' || cs.family === selectedFamily.value
      return matchSearch && matchFamily
    })
  )

  function toPinnedRoot(cs: CognateSet): PinnedRoot {
    return { cs, distribution: familyDistribution(cs), branches: rootBranches(cs) }
  }

  const pinnedSlots = computed<(PinnedRoot | null)[]>(() =>
    pinnedRoots.value.map(key => {
      const cs = key ? COGNATE_SETS.find(c => rootKey(c.root, c.meaning) === key) : undefined
      return cs ? toPinnedRoot(cs) : null
    })
  )

  const pinnedSet = computed(() => new Set(pinnedRoots.value.filter(Boolean) as string[]))

  // 固定到下一个空槽位；两槽已满则覆盖右侧槽位；已固定则忽略
  function pinCs(cs: CognateSet, slot?: number) {
    const key = rootKey(cs.root, cs.meaning)
    if (pinnedSet.value.has(key)) return
    if (slot === 0 || slot === 1) {
      pinnedRoots.value[slot] = key
    } else {
      const empty = pinnedRoots.value.findIndex(r => r === null)
      if (empty >= 0) pinnedRoots.value[empty] = key
      else pinnedRoots.value[1] = key
    }
  }

  function pinRoot(root: string, meaning: string, slot?: number) {
    const cs = COGNATE_SETS.find(c => c.root === root && c.meaning === meaning)
    if (cs) pinCs(cs, slot)
  }

  function unpinKey(key: string) {
    pinnedRoots.value = pinnedRoots.value.map(r => (r === key ? null : r))
  }

  function unpinRoot(root: string, meaning: string) {
    unpinKey(rootKey(root, meaning))
  }

  function clearPins() {
    pinnedRoots.value = [null, null]
  }

  return {
    graph, selectedNode, searchQuery, selectedFamily, filteredCognates,
    pinnedRoots, pinnedSlots, pinnedSet, rootKey, pinCs, pinRoot, unpinKey, unpinRoot, clearPins,
  }
})
