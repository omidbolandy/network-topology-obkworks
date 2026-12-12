<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { NODE_CATEGORIES, NODE_TYPES } from '../../utils/nodeTypes.js'

const props = defineProps({
  tapToAdd: {
    type: Boolean,
    default: false,
  },
})
const { t } = useI18n()
const emit = defineEmits(['tap-add'])
const search = ref('')
const expandedCategories = ref(new Set(['network']))

function normalize(value) {
  return value.toLocaleLowerCase().trim()
}

const filteredCategories = computed(() => {
  const query = normalize(search.value)

  return NODE_CATEGORIES.map(category => {
    const categoryNames = [
      category.id,
      t(category.labelKey),
      category.id === 'network' ? 'Network' : '',
      category.id === 'network' ? 'شبکه' : '',
      category.id === 'serverStorage' ? 'Server & Storage' : '',
      category.id === 'serverStorage' ? 'سرور و ذخیره‌سازی' : '',
      category.id === 'endpoints' ? 'Endpoints' : '',
      category.id === 'endpoints' ? 'نقاط پایانی' : '',
      category.id === 'wanCloud' ? 'WAN & Cloud' : '',
      category.id === 'wanCloud' ? 'شبکه گسترده و ابر' : '',
      category.id === 'other' ? 'Other / Misc' : '',
      category.id === 'other' ? 'سایر / متفرقه' : '',
    ]
    const categoryMatches = query && categoryNames.some(name => normalize(name).includes(query))
    const nodes = NODE_TYPES.filter(node => {
      if (node.category !== category.id || !query || categoryMatches) {
        return node.category === category.id
      }

      return [node.type, node.type.replaceAll('-', ' '), node.name, node.nameFa, t(node.labelKey)]
        .some(value => normalize(value).includes(query))
    })

    return { ...category, nodes }
  }).filter(category => category.nodes.length > 0)
})

function isExpanded(categoryId) {
  return Boolean(normalize(search.value)) || expandedCategories.value.has(categoryId)
}

function toggleCategory(categoryId) {
  const expanded = new Set(expandedCategories.value)
  if (expanded.has(categoryId)) {
    expanded.delete(categoryId)
  } else {
    expanded.add(categoryId)
  }
  expandedCategories.value = expanded
}

function startDrag(event, node) {
  event.dataTransfer.effectAllowed = 'copy'
  event.dataTransfer.setData('application/x-obk-node-type', node.type)
  event.dataTransfer.setData('application/vueflow', node.type)
}
</script>

<template>
  <aside class="flex min-h-0 flex-col border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:row-span-2 lg:max-h-none lg:border-b-0 lg:border-e xl:row-span-1" :class="props.tapToAdd ? 'h-full' : 'max-h-80'">
    <div class="border-b border-slate-200 p-4 dark:border-slate-800">
      <h2 class="text-base font-semibold">{{ t('nodes.sidebarTitle') }}</h2>
      <p class="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
        {{ t(props.tapToAdd ? 'responsive.tapToAddHint' : 'nodes.dragHint') }}
      </p>
      <label class="sr-only" for="node-search">{{ t('nodes.searchLabel') }}</label>
      <div class="relative mt-4">
        <svg aria-hidden="true" class="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.7" />
          <path d="m16 16 4 4" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" />
        </svg>
        <input
          id="node-search"
          v-model="search"
          class="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 ps-9 pe-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          :placeholder="t('nodes.searchPlaceholder')"
          type="search"
        />
      </div>
    </div>

    <div class="min-h-0 flex-1 overflow-y-auto p-3">
      <section v-for="category in filteredCategories" :key="category.id" class="mb-2 last:mb-0">
        <h3>
          <button
            class="flex w-full items-center justify-between rounded-lg px-2 py-2 text-start text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            type="button"
            :aria-expanded="isExpanded(category.id)"
            @click="toggleCategory(category.id)"
          >
            <span>{{ t(category.labelKey) }}</span>
            <span class="flex items-center gap-2 text-xs font-normal text-slate-500 dark:text-slate-400">
              {{ category.nodes.length }}
              <svg aria-hidden="true" class="size-4 transition-transform" :class="isExpanded(category.id) ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="m6 9 6 6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
              </svg>
            </span>
          </button>
        </h3>
        <ul v-if="isExpanded(category.id)" class="mt-1 space-y-1">
          <li v-for="node in category.nodes" :key="node.type">
            <button
              class="flex w-full cursor-grab items-center gap-3 rounded-lg border border-transparent px-2 py-2 text-start text-sm text-slate-700 transition hover:border-slate-200 hover:bg-slate-50 active:cursor-grabbing dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
              type="button"
              draggable="true"
              :data-node-type="node.type"
              @dragstart="startDrag($event, node)"
              @click="props.tapToAdd && emit('tap-add', node.type)"
            >
              <span class="network-node-icon grid size-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200" v-html="node.icon"></span>
              <span>{{ t(node.labelKey) }}</span>
            </button>
          </li>
        </ul>
      </section>
      <p v-if="filteredCategories.length === 0" class="px-2 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
        {{ t('nodes.noResults') }}
      </p>
    </div>
  </aside>
</template>
