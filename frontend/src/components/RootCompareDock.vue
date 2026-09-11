<template>
  <div class="bg-slate-800 rounded-lg p-4 border border-slate-700">
    <div class="flex items-center justify-between mb-3">
      <h3 class="text-sm font-bold text-slate-400">
        词根双栏对比台
        <span class="ml-2 text-xs font-normal text-slate-500">固定两个词根，并排对比语义 · 语系分布 · 演化分支</span>
      </h3>
      <button v-if="store.pinnedSet.size" @click="store.clearPins()"
        class="text-xs px-2 py-1 rounded border border-slate-600 text-slate-400 hover:text-slate-200 hover:border-slate-400">
        清空固定
      </button>
    </div>

    <div class="grid md:grid-cols-2 gap-4">
      <div v-for="(slot, si) in store.pinnedSlots" :key="si"
        class="rounded-lg border bg-slate-900 p-3"
        :class="slot ? 'border-cyan-700' : 'border-dashed border-slate-600'">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold" :class="si === 0 ? 'text-cyan-400' : 'text-purple-400'">
            {{ si === 0 ? '左栏' : '右栏' }}
          </span>
          <button v-if="slot" @click="store.unpinKey(store.rootKey(slot.cs.root, slot.cs.meaning))"
            class="text-xs text-slate-500 hover:text-red-400">移除 ✕</button>
        </div>

        <!-- 空槽位：直接选择词根固定 -->
        <div v-if="!slot" class="py-8 text-center">
          <div class="text-slate-600 text-3xl mb-2">⌖</div>
          <div class="text-xs text-slate-500 mb-3">尚未固定词根，可在此选择或从对照表点击 📌</div>
          <select :value="''" @change="onPick(si, ($event.target as HTMLSelectElement).value)"
            class="bg-slate-800 border border-slate-600 rounded px-2 py-1.5 text-xs text-slate-300 max-w-full">
            <option value="" disabled>选择词根…</option>
            <option v-for="cs in COGNATE_SETS" :key="store.rootKey(cs.root, cs.meaning)"
              :value="store.rootKey(cs.root, cs.meaning)"
              :disabled="store.pinnedSet.has(store.rootKey(cs.root, cs.meaning))">
              {{ cs.root }} · {{ cs.meaning }}{{ store.pinnedSet.has(store.rootKey(cs.root, cs.meaning)) ? '（已固定）' : '' }}
            </option>
          </select>
        </div>

        <template v-else>
          <!-- 语义 -->
          <div class="mb-3">
            <div class="text-[11px] font-bold text-slate-500 mb-1">语义</div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-base font-mono font-bold text-cyan-300">{{ slot.cs.root }}</span>
              <span class="text-sm text-slate-300">{{ slot.cs.meaning }}</span>
            </div>
            <div class="flex gap-2 mt-1 text-[11px]">
              <span class="px-1.5 py-0.5 rounded" :style="{ backgroundColor: familyColor(slot.cs.family) + '33', color: familyColor(slot.cs.family) }">
                {{ familyName(slot.cs.family) }}
              </span>
              <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">{{ slot.cs.period }}</span>
              <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                证实语言 {{ attestedCount(slot) }}
              </span>
            </div>
          </div>

          <!-- 语系分布 -->
          <div class="mb-3">
            <div class="text-[11px] font-bold text-slate-500 mb-1">语系分布</div>
            <div class="space-y-1.5">
              <div v-for="d in slot.distribution" :key="d.familyId"
                class="rounded bg-slate-800 px-2 py-1.5">
                <div class="flex items-center gap-1.5 text-xs font-bold mb-1">
                  <span class="w-2.5 h-2.5 rounded-full" :style="{ backgroundColor: d.color }"></span>
                  {{ d.name }}
                  <span class="text-slate-500 font-normal">{{ d.languages.length }} 种语言</span>
                </div>
                <div class="flex flex-wrap gap-1">
                  <span v-for="l in d.languages" :key="l.language"
                    class="inline-flex items-center gap-1 rounded bg-slate-900 px-1.5 py-0.5 text-[11px]">
                    <span class="w-1.5 h-1.5 rounded-full" :style="{ backgroundColor: langColor(l.language) }"></span>
                    <span class="text-slate-400">{{ l.language }}</span>
                    <span class="font-mono" :style="{ color: langColor(l.language) }">{{ l.word }}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- 演化分支 -->
          <div>
            <div class="text-[11px] font-bold text-slate-500 mb-1">演化分支</div>
            <div class="space-y-1.5">
              <div v-for="b in slot.branches" :key="b.branch" class="rounded bg-slate-800 px-2 py-1.5">
                <div class="flex items-center justify-between text-xs mb-1">
                  <span class="font-bold text-slate-300">{{ b.branch }}</span>
                  <span class="text-slate-500">{{ b.attested.length }}/{{ b.languages.length }}</span>
                </div>
                <div class="h-1 rounded bg-slate-700 overflow-hidden mb-1.5">
                  <div class="h-full rounded transition-all"
                    :class="b.coverage === 1 ? 'bg-green-500' : b.coverage > 0 ? 'bg-amber-500' : 'bg-slate-600'"
                    :style="{ width: Math.round(b.coverage * 100) + '%' }"></div>
                </div>
                <div class="flex flex-wrap gap-1">
                  <span v-for="lang in b.languages" :key="lang"
                    class="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px]"
                    :class="attestedWord(b, lang) ? 'bg-slate-900' : 'bg-slate-900/50 text-slate-600'">
                    <span :class="attestedWord(b, lang) ? 'text-slate-500' : 'line-through'">{{ lang }}</span>
                    <span v-if="attestedWord(b, lang)" class="font-mono" :style="{ color: langColor(lang) }">
                      {{ attestedWord(b, lang) }}
                    </span>
                    <span v-else>缺证</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- 差异速览：双栏均已固定时出现 -->
    <div v-if="left && right" class="mt-4 rounded-lg border border-slate-700 bg-slate-900/60 p-3">
      <div class="text-[11px] font-bold text-slate-500 mb-2">差异速览</div>
      <div class="grid sm:grid-cols-3 gap-3 text-xs">
        <!-- 语义差异 -->
        <div>
          <div class="text-slate-500 mb-1">语义</div>
          <div v-if="sameMeaning" class="flex items-center gap-1.5 text-green-400">
            <span>✓</span><span>语义一致：{{ left.cs.meaning }}</span>
          </div>
          <div v-else class="space-y-1">
            <div class="flex items-center gap-1.5"><span class="text-cyan-400">左</span>{{ left.cs.meaning }}</div>
            <div class="flex items-center gap-1.5"><span class="text-purple-400">右</span>{{ right.cs.meaning }}</div>
            <div class="text-amber-400">语义场不同，可观察概念漂移</div>
          </div>
        </div>
        <!-- 语系分布差异 -->
        <div>
          <div class="text-slate-500 mb-1">语系分布</div>
          <div v-if="left.cs.family === right.cs.family" class="flex items-center gap-1.5 text-green-400">
            <span>✓</span><span>同属{{ familyName(left.cs.family) }}</span>
          </div>
          <div v-else class="space-y-1">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: familyColor(left.cs.family) }"></span>
              {{ familyName(left.cs.family) }} ↔
              <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: familyColor(right.cs.family) }"></span>
              {{ familyName(right.cs.family) }}
            </div>
            <div class="text-amber-400">跨语系平行词根，非同源</div>
          </div>
        </div>
        <!-- 演化分支差异 -->
        <div>
          <div class="text-slate-500 mb-1">演化分支</div>
          <div class="space-y-1">
            <div v-if="branchDiff.common.length" class="flex flex-wrap gap-1">
              <span v-for="b in branchDiff.common" :key="'c' + b"
                class="px-1.5 py-0.5 rounded bg-green-500/15 text-green-400 border border-green-800">共有 · {{ b }}</span>
            </div>
            <div v-if="branchDiff.onlyLeft.length" class="flex flex-wrap gap-1">
              <span v-for="b in branchDiff.onlyLeft" :key="'l' + b"
                class="px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400 border border-cyan-900">仅左 · {{ b }}</span>
            </div>
            <div v-if="branchDiff.onlyRight.length" class="flex flex-wrap gap-1">
              <span v-for="b in branchDiff.onlyRight" :key="'r' + b"
                class="px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-400 border border-purple-900">仅右 · {{ b }}</span>
            </div>
            <div v-if="!branchDiff.common.length" class="text-amber-400">无共同分支结构</div>
          </div>
        </div>
      </div>
      <!-- 语言覆盖差异 -->
      <div class="mt-3 pt-3 border-t border-slate-800 text-xs">
        <span class="text-slate-500">语言覆盖差异：</span>
        <span v-if="!langDiff.onlyLeft.length && !langDiff.onlyRight.length" class="text-green-400">两词根在相同语言集合中均有证实 ✓</span>
        <span v-else class="flex flex-wrap gap-1 mt-1">
          <span v-for="l in langDiff.onlyLeft" :key="'ll' + l"
            class="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-900">仅左有 · {{ l }}</span>
          <span v-for="l in langDiff.onlyRight" :key="'rl' + l"
            class="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-900">仅右有 · {{ l }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useEtymologyStore, COGNATE_SETS, rootKey } from '../store/etymology'
import { LANGUAGE_FAMILIES, LANGUAGE_COLORS } from '../mock/data'
import type { PinnedRoot } from '../store/etymology'
import type { RootBranchView } from '../types'

const store = useEtymologyStore()

const left = computed(() => store.pinnedSlots[0])
const right = computed(() => store.pinnedSlots[1])

const sameMeaning = computed(() =>
  !!left.value && !!right.value && left.value.cs.meaning === right.value.cs.meaning
)

function onPick(slot: number, key: string) {
  if (!key) return
  const cs = COGNATE_SETS.find(c => rootKey(c.root, c.meaning) === key)
  if (cs) store.pinCs(cs, slot)
}

function familyName(id: string) {
  return LANGUAGE_FAMILIES.find(f => f.id === id)?.name || id
}
function familyColor(id: string) {
  return LANGUAGE_FAMILIES.find(f => f.id === id)?.color || '#64748b'
}
function langColor(lang: string) {
  return LANGUAGE_COLORS[lang] || '#94a3b8'
}
function attestedCount(slot: PinnedRoot) {
  return slot.distribution.reduce((n, d) => n + d.languages.length, 0)
}
function attestedWord(b: RootBranchView, lang: string) {
  return b.attested.find(a => a.language === lang)?.word
}
function attestedLanguages(slot: PinnedRoot | null) {
  return new Set(slot ? slot.distribution.flatMap(d => d.languages.map(l => l.language)) : [])
}

const branchDiff = computed(() => {
  const lb = new Set(left.value?.branches.map(b => b.branch) || [])
  const rb = new Set(right.value?.branches.map(b => b.branch) || [])
  return {
    common: [...lb].filter(b => rb.has(b)),
    onlyLeft: [...lb].filter(b => !rb.has(b)),
    onlyRight: [...rb].filter(b => !lb.has(b)),
  }
})

const langDiff = computed(() => {
  const ll = attestedLanguages(left.value)
  const rl = attestedLanguages(right.value)
  return {
    onlyLeft: [...ll].filter(l => !rl.has(l)),
    onlyRight: [...rl].filter(l => !ll.has(l)),
  }
})
</script>
