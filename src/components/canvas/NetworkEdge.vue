<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { BaseEdge, EdgeLabelRenderer, Position, getBezierPath } from '@vue-flow/core'
import { EDGE_TYPE_MAP } from '../../utils/edgeTypes.js'

const props = defineProps({
  id: { type: String, required: true },
  sourceX: { type: Number, required: true },
  sourceY: { type: Number, required: true },
  targetX: { type: Number, required: true },
  targetY: { type: Number, required: true },
  sourcePosition: { type: String, default: Position.Right },
  targetPosition: { type: String, default: Position.Left },
  markerEnd: { type: String, default: undefined },
  interactionWidth: { type: Number, default: 20 },
  data: { type: Object, default: () => ({}) },
})

const edgeType = computed(() => EDGE_TYPE_MAP[props.data.edgeType] || EDGE_TYPE_MAP.ethernet)
const color = computed(() => props.data.color || edgeType.value.defaultColor)
const pathGeometry = computed(() => getBezierPath({
  sourceX: props.sourceX,
  sourceY: props.sourceY,
  sourcePosition: props.sourcePosition,
  targetX: props.targetX,
  targetY: props.targetY,
  targetPosition: props.targetPosition,
}))
const label = computed(() => String(props.data.bandwidthLabel || '').slice(0, 20))
const motionPathId = computed(() => `network-edge-motion-${props.id.replace(/[^a-zA-Z0-9_-]/g, '-')}`)
const prefersReducedMotion = ref(false)
const isAnimated = computed(() => Boolean(props.data.animation) && !prefersReducedMotion.value)
const motionStyle = computed(() => ({
  stroke: color.value,
  strokeWidth: edgeType.value.strokeWidth,
  strokeDasharray: edgeType.value.dashArray,
}))
const edgePaths = computed(() => {
  const [path] = pathGeometry.value
  if (edgeType.value.lineStyle !== 'double') {
    return [{ path, markerEnd: props.markerEnd }]
  }

  return [-2, 2].map(offset => ({
    path: getBezierPath({
      sourceX: props.sourceX,
      sourceY: props.sourceY + offset,
      sourcePosition: props.sourcePosition,
      targetX: props.targetX,
      targetY: props.targetY + offset,
      targetPosition: props.targetPosition,
    })[0],
    markerEnd: undefined,
  }))
})

let motionPreference

function updateMotionPreference(event) {
  prefersReducedMotion.value = event.matches
}

onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  prefersReducedMotion.value = motionPreference.matches
  motionPreference.addEventListener('change', updateMotionPreference)
})

onBeforeUnmount(() => {
  motionPreference?.removeEventListener('change', updateMotionPreference)
})
</script>

<template>
  <BaseEdge
    v-for="(edgePath, index) in edgePaths"
    :key="index"
    :path="edgePath.path"
    :marker-end="edgePath.markerEnd"
    :interaction-width="interactionWidth"
    :style="motionStyle"
    class="network-edge-path"
  />
  <path v-if="isAnimated" :id="motionPathId" :d="pathGeometry[0]" fill="none" stroke="none" />
  <path v-if="isAnimated" d="M -4 -3 L 4 0 L -4 3 Z" :fill="color" class="network-edge-flow-arrow">
    <animateMotion dur="1.8s" repeatCount="indefinite" rotate="auto">
      <mpath :href="`#${motionPathId}`" />
    </animateMotion>
  </path>
  <EdgeLabelRenderer v-if="label">
    <div
      class="pointer-events-none absolute rounded-md border border-slate-200 bg-white/95 px-2 py-1 text-xs font-semibold text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-100"
      :style="{ transform: `translate(-50%, -50%) translate(${pathGeometry[1]}px, ${pathGeometry[2]}px)` }"
      dir="ltr"
    >
      {{ label }}
    </div>
  </EdgeLabelRenderer>
</template>
