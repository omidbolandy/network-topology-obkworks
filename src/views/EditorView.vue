<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import NetworkCanvas from '../components/canvas/NetworkCanvas.vue'
import NodeSidebar from '../components/panels/NodeSidebar.vue'
import PropertiesPanel from '../components/panels/PropertiesPanel.vue'
import TopBar from '../components/toolbar/TopBar.vue'
import ToastNotification from '../components/ui/ToastNotification.vue'
import StartModal from '../components/ui/StartModal.vue'
import Drawer from '../components/panels/Drawer.vue'
import BottomSheet from '../components/panels/BottomSheet.vue'
import { useShortcuts } from '../composables/useShortcuts.js'
import { useHistory } from '../composables/useHistory.js'
import { useDiagramStore } from '../stores/diagramStore.js'
import { DIAGRAM_TEMPLATE_MAP } from '../templates/index.js'
import { DiagramExportError } from '../utils/exportHelpers.js'
import { exportPNG as savePNG } from '../utils/exportPNG.js'
import { exportPDF as savePDF } from '../utils/exportPDF.js'
import { DiagramImportError, exportJSON as saveJSON, importJSON } from '../utils/exportJSON.js'
import { useSettingsStore } from '../stores/settingsStore.js'
import { useBreakpoint } from '../composables/useBreakpoint.js'

const { t } = useI18n()
const route = useRoute()
const diagramStore = useDiagramStore()
const settings = useSettingsStore()
const { hasSavedDiagram, hasDiagramContent, isInitialized, storageLoadError, storageSaveError } = storeToRefs(diagramStore)
const canvasRef = ref(null)
const selectedElement = ref(null)
const toastMessage = ref('')
const toastId = ref(0)
const helpOpen = ref(false)
const tabletNodesOpen = ref(false)
const tabletPropertiesOpen = ref(false)
const mobileNodesOpen = ref(false)
const mobilePropertiesOpen = ref(false)
const { width, isMobile, isTablet, isDesktop } = useBreakpoint()
const showTabletMiniMap = computed(() => isTablet.value && width.value >= 900)
const history = useHistory()
const { canUndo, canRedo } = history

function onSelectionChange(element) {
  selectedElement.value = element
}

function showToast(message) {
  toastMessage.value = message
  toastId.value += 1
}

function dismissToast() {
  toastMessage.value = ''
}

function clearSelection() {
  selectedElement.value = null
}

function addNodeFromPalette(type) {
  canvasRef.value?.addNodeAtCenter(type)
  if (isMobile.value) {
    mobileNodesOpen.value = false
  }
  if (isTablet.value) {
    tabletNodesOpen.value = false
  }
}

function chooseBlankCanvas() {
  diagramStore.loadBlank()
  history.clearHistory()
  clearSelection()
}

function continueSavedDiagram() {
  if (!diagramStore.loadSavedDiagram()) {
    showToast(t('storage.loadError'))
    return
  }
  clearSelection()
}

function loadTemplate(id) {
  const template = DIAGRAM_TEMPLATE_MAP[id]
  if (!template) {
    showToast(t('templates.invalidTemplate'))
    return
  }

  diagramStore.loadDiagram(template.diagram)
  history.clearHistory()
  clearSelection()
}

watch(
  () => route.query.template,
  (id) => {
    if (typeof id === 'string' && DIAGRAM_TEMPLATE_MAP[id]) {
      loadTemplate(id)
    }
  },
  { immediate: true },
)

function chooseToolbarTemplate(id) {
  if (diagramStore.hasDiagramContent && !window.confirm(t('templates.confirmOverwrite'))) {
    return
  }
  loadTemplate(id)
}

function getImageExportOptions() {
  if (!canvasRef.value) {
    throw new DiagramExportError()
  }
  return {
    element: canvasRef.value.getExportElement(),
    theme: settings.theme,
    getViewport: canvasRef.value.getViewport,
    setViewport: canvasRef.value.setViewport,
  }
}

async function runImageExport(exporter) {
  try {
    await exporter(getImageExportOptions())
    showToast(t('export.success'))
  } catch (error) {
    if (error instanceof DiagramExportError) {
      showToast(t('export.failed'))
      return
    }
    throw error
  }
}

function exportDiagramJSON() {
  saveJSON({
    nodes: diagramStore.nodes,
    edges: diagramStore.edges,
    viewport: canvasRef.value.getViewport(),
  })
  showToast(t('export.success'))
}

async function importDiagramFile(file) {
  let imported
  try {
    imported = await importJSON(file)
  } catch (error) {
    if (error instanceof DiagramImportError) {
      showToast(t(`import.errors.${error.code}`))
      return
    }
    throw error
  }

  if (diagramStore.hasDiagramContent && !window.confirm(t('import.confirmReplace'))) {
    return
  }

  diagramStore.loadDiagram(imported)
  history.clearHistory()
  clearSelection()
  await nextTick()
  await canvasRef.value.setViewport(imported.viewport, { duration: 0 })
  showToast(t('import.success'))
}

function undoHistory() {
  if (history.undo()) {
    onSelectionChange(null)
  }
}

function redoHistory() {
  if (history.redo()) {
    onSelectionChange(null)
  }
}

const shortcuts = useShortcuts({
  onSelectionChange,
  onUndo: undoHistory,
  onRedo: redoHistory,
  onHistoryChange: history.record,
  onHelp: () => { helpOpen.value = true },
})
const {
  canCopy,
  canPaste,
  canDelete,
  copySelected,
  pasteSelected,
  deleteSelected,
} = shortcuts

watch(storageLoadError, (hasError) => {
  if (hasError) {
    showToast(t('storage.loadError'))
  }
}, { immediate: true })

watch(storageSaveError, (hasError) => {
  if (hasError) {
    showToast(t('storage.saveError'))
  }
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <TopBar
      :can-undo="canUndo"
      :can-redo="canRedo"
      :can-copy="canCopy"
      :can-paste="canPaste"
      :can-delete="canDelete"
      :can-export-image="hasDiagramContent"
      :help-open="helpOpen"
      @undo="undoHistory"
      @redo="redoHistory"
      @copy="copySelected"
      @paste="pasteSelected"
      @delete="deleteSelected"
      @select-template="chooseToolbarTemplate"
      @export-png="runImageExport(savePNG)"
      @export-pdf="runImageExport(savePDF)"
      @export-json="exportDiagramJSON"
      @import-json="importDiagramFile"
      @open-help="helpOpen = true"
      @close-help="helpOpen = false"
    />
    <section class="flex flex-1 flex-col px-4 py-5 sm:px-6 sm:py-6">
      <header class="mx-auto mb-4 w-full max-w-[1800px]">
        <h1 class="text-xl font-semibold sm:text-2xl">{{ t('editor.title') }}</h1>
        <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">{{ t('editor.description') }}</p>
        <p class="mt-1 text-xs text-slate-500 dark:text-slate-500">{{ t('editor.shortcutsHint') }}</p>
      </header>
      <div
        class="mx-auto min-h-0 w-full max-w-[1800px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        :class="[
          isDesktop ? 'h-[calc(100dvh-12rem)] min-h-[32rem] lg:flex' : 'relative',
          isTablet ? 'h-[calc(100dvh-11rem)] min-h-[26rem]' : '',
          isMobile ? 'h-[calc(100dvh-9rem)] min-h-[22rem]' : '',
        ]"
        dir="ltr"
      >
        <template v-if="isDesktop">
          <NodeSidebar
            :tap-to-add="false"
            :dir="settings.locale === 'fa' ? 'rtl' : 'ltr'"
            :class="settings.locale === 'fa' ? 'lg:order-3 lg:w-56 lg:shrink-0 xl:w-72' : 'lg:order-1 lg:w-56 lg:shrink-0 xl:w-72'"
          />
          <NetworkCanvas
            ref="canvasRef"
            class="min-w-0 lg:order-2 lg:flex-1"
            :is-mobile="isMobile"
            :is-tablet="isTablet"
            :show-mini-map="isDesktop || showTabletMiniMap"
            @selection-change="onSelectionChange"
            @toast="showToast"
            @history-change="history.record"
          />
          <PropertiesPanel
            :selected-element="selectedElement"
            :dir="settings.locale === 'fa' ? 'rtl' : 'ltr'"
            :class="settings.locale === 'fa' ? 'lg:order-1 lg:w-64 lg:shrink-0 xl:w-80' : 'lg:order-3 lg:w-64 lg:shrink-0 xl:w-80'"
            @history-change="history.recordDebounced"
          />
        </template>

        <template v-else>
          <NetworkCanvas
            ref="canvasRef"
            :is-mobile="isMobile"
            :is-tablet="isTablet"
            :show-mini-map="isDesktop || showTabletMiniMap"
            @selection-change="onSelectionChange"
            @toast="showToast"
            @history-change="history.record"
          />

          <div v-if="isTablet" class="absolute end-4 top-4 z-20 flex gap-2" dir="ltr">
            <button
              class="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              type="button"
              @click="tabletNodesOpen = !tabletNodesOpen"
            >
              {{ t('responsive.openNodes') }}
            </button>
            <button
              class="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              type="button"
              @click="tabletPropertiesOpen = !tabletPropertiesOpen"
            >
              {{ t('responsive.openProperties') }}
            </button>
          </div>

          <div v-if="isMobile" class="absolute bottom-5 end-5 z-20 flex flex-col gap-2" dir="ltr">
            <button
              v-if="selectedElement"
              class="grid size-12 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              type="button"
              :aria-label="t('responsive.openProperties')"
              :title="t('responsive.openProperties')"
              @click="mobilePropertiesOpen = !mobilePropertiesOpen"
            >
              <svg aria-hidden="true" class="size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 6h16M4 12h10M4 18h16" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" />
              </svg>
            </button>
            <button
              class="grid size-14 place-items-center rounded-full bg-sky-600 text-white shadow-lg shadow-sky-600/25 hover:bg-sky-500"
              type="button"
              :aria-label="t('responsive.openNodes')"
              :title="t('responsive.openNodes')"
              @click="mobileNodesOpen = !mobileNodesOpen"
            >
              <svg aria-hidden="true" class="size-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5v14m-7-7h14" stroke="currentColor" stroke-linecap="round" stroke-width="2" />
              </svg>
            </button>
          </div>
        </template>
      </div>

      <Drawer
        :open="tabletNodesOpen"
        :side="settings.locale === 'fa' ? 'right' : 'left'"
        :label="t('responsive.openNodes')"
        @close="tabletNodesOpen = false"
      >
        <NodeSidebar :tap-to-add="true" :dir="settings.locale === 'fa' ? 'rtl' : 'ltr'" @tap-add="addNodeFromPalette" />
      </Drawer>
      <Drawer
        :open="tabletPropertiesOpen"
        :side="settings.locale === 'fa' ? 'left' : 'right'"
        :label="t('responsive.openProperties')"
        @close="tabletPropertiesOpen = false"
      >
        <PropertiesPanel class="h-full" :selected-element="selectedElement" :dir="settings.locale === 'fa' ? 'rtl' : 'ltr'" @history-change="history.recordDebounced" />
      </Drawer>
      <BottomSheet
        :open="mobileNodesOpen"
        :label="t('responsive.openNodes')"
        @close="mobileNodesOpen = false"
      >
        <NodeSidebar :tap-to-add="true" :dir="settings.locale === 'fa' ? 'rtl' : 'ltr'" @tap-add="addNodeFromPalette" />
      </BottomSheet>
      <BottomSheet
        :open="mobilePropertiesOpen"
        :label="t('responsive.openProperties')"
        @close="mobilePropertiesOpen = false"
      >
        <PropertiesPanel class="h-full" :selected-element="selectedElement" :dir="settings.locale === 'fa' ? 'rtl' : 'ltr'" @history-change="history.recordDebounced" />
      </BottomSheet>
      <ToastNotification :message="toastMessage" :toast-id="toastId" @dismiss="dismissToast" />
    </section>
    <StartModal
      :open="!isInitialized"
      :has-saved-diagram="hasSavedDiagram"
      :has-diagram-content="hasDiagramContent || hasSavedDiagram"
      @continue="continueSavedDiagram"
      @blank="chooseBlankCanvas"
      @template="loadTemplate"
    />
  </div>
</template>
