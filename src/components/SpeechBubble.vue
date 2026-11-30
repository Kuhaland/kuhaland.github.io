<template>
  <span class="speech"
        :class="`speech--${align}`"
        aria-hidden="true"
  >
    <Transition name="speech">
      <span v-if="visible"
            :key="text"
            class="speech__bubble"
      >
        {{ text }}
      </span>
    </Transition>
  </span>
</template>

<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'

const props = defineProps({
  messages: { type: Array, default: () => [] },
  active: { type: Boolean, default: true },
  random: { type: Boolean, default: false },
  align: { type: String, default: 'start' },
  startDelay: { type: Number, default: 1300 },
  showMs: { type: Number, default: 3000 },
  gapMs: { type: Number, default: 700 },
  randomGapMs: { type: Array, default: () => [2500, 6000] },
})

const emit = defineEmits(['show', 'stop'])

const text = ref('')
const visible = ref(false)
let timer = null

function schedule(fn, ms) {
  clearTimeout(timer)
  timer = setTimeout(fn, ms)
}

function nextGap() {
  if (!props.random) return props.gapMs
  const [min, max] = props.randomGapMs
  return min + Math.random() * (max - min)
}

function showAt(index) {
  const list = props.messages
  if (!list.length) return
  text.value = list[index % list.length]
  visible.value = true
  emit('show')
  schedule(() => {
    visible.value = false
    schedule(() => showAt((index + 1) % list.length), nextGap())
  }, props.showMs)
}

function start() {
  stop()
  schedule(() => showAt(0), props.startDelay)
}

function stop() {
  clearTimeout(timer)
  timer = null
  visible.value = false
  emit('stop')
}

watch(
  () => props.active,
  (active) => (active ? start() : stop()),
  { immediate: true }
)

onBeforeUnmount(() => clearTimeout(timer))
</script>

<style scoped lang="scss">
.speech {
  position: absolute;
  pointer-events: none;

  &__bubble {
    position: relative;
    display: block;
    width: max-content; max-width: 100%;
    padding: 0.5rem 0.875rem;
    border-radius: 1rem 1rem 1rem 0;
    background: #fff; box-shadow: 0 0.5rem 1.25rem rgba(0, 0, 0, 0.18);
    font-size: 0.9375rem; font-weight: 700; color: #1c1c1e; line-height: 1.4; word-break: keep-all; text-align: left;
    transform-origin: 0 100%;

    &::after {
      content: '';
      position: absolute; top: calc(100% - 1px); left: 0;
      width: 0.75rem; height: 0.625rem;
      background: inherit; clip-path: polygon(0 0, 100% 0, 0 100%);
    }
  }

  &--end &__bubble {
    margin-left: auto;
  }
}

.speech-enter-active {
  transition: opacity 0.4s ease,
    transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.speech-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.speech-enter-from,
.speech-leave-to {
  opacity: 0; transform: translateY(0.5rem) scale(0.6);
}

@media (prefers-reduced-motion: reduce) {
  .speech-enter-active,
  .speech-leave-active {
    transition: opacity 0.2s ease;
  }

  .speech-enter-from,
  .speech-leave-to {
    transform: none;
  }
}
</style>
