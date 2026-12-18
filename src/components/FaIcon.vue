<script setup>
import { computed } from 'vue'

const props = defineProps({
  icon: {
    type: [Object, Array, String],
    required: true,
  },
})

const iconData = computed(() => {
  const def = props.icon?.icon
  if (!Array.isArray(def) || def.length < 5) {
    return { w: 512, h: 512, paths: [] }
  }
  const [w, h, , , svgPathData] = def
  const paths = Array.isArray(svgPathData) ? svgPathData : [svgPathData]
  return { w, h, paths: paths.filter(Boolean) }
})
</script>

<template>
  <svg
    class="svg-inline--fa"
    :viewBox="`0 0 ${iconData.w} ${iconData.h}`"
    fill="currentColor"
    role="img"
    aria-hidden="true"
    focusable="false"
  >
    <path v-for="(d, idx) in iconData.paths" :key="idx" :d="d" />
  </svg>
</template>
