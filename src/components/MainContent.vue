<template>
  <main ref="stage"
        class="stage"
        :class="{ 'is-entered': entered }"
        tabindex="0"
        @keydown="onKeydown"
  >
    <!-- Sections -->
    <div class="stage__track"
         :style="vStyle"
         @transitionend="onTransitionEnd"
    >
      <div v-for="(item, i) in items"
           :key="item.id"
           class="stage__section"
      >
        <AboutSection v-if="item.id === 'about'"
                      ref="aboutRef"
                      :item="item"
                      :active="i === sectionIndex"
                      @contact="emit('contact')"
        />
        <ProfileSection v-else-if="item.id === 'profile'"
                        :item="item"
                        :active="i === sectionIndex"
        />
        <CareerSection v-else-if="item.id === 'career'"
                       :inner-index="careerIndex"
                       :active="i === sectionIndex"
                       @select-career="(n) => setInner('career', n)"
        />
        <WorkSection v-else-if="item.id === 'work'"
                     :inner-index="workIndex"
                     :active="i === sectionIndex"
                     @select-project="(n) => setInner('work', n)"
        />
        <ContactSection v-else-if="item.id === 'contact'"
                        :item="item"
                        :active="i === sectionIndex"
        />
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import AboutSection from './sections/AboutSection.vue'
import ProfileSection from './sections/ProfileSection.vue'
import CareerSection from './sections/CareerSection.vue'
import WorkSection from './sections/WorkSection.vue'
import ContactSection from './sections/ContactSection.vue'
import { projects } from '../data/projects.js'
import { career } from '../data/career.js'

const props = defineProps({
  items: { type: Array, required: true },
  sectionIndex: { type: Number, default: 0 },
  workIndex: { type: Number, default: 0 },
  careerIndex: { type: Number, default: 0 },
  entered: { type: Boolean, default: false },
})

const emit = defineEmits([
  'update:sectionIndex',
  'update:workIndex',
  'update:careerIndex',
  'contact',
])

const INNER = {
  work: {
    last: projects.length - 1,
    current: () => props.workIndex,
    event: 'update:workIndex',
  },
  career: {
    last: career.length - 1,
    current: () => props.careerIndex,
    event: 'update:careerIndex',
  },
}

const stage = ref(null)
const aboutRef = ref(null)
const isAnimating = ref(false)
let touchStartY = 0
let touchEdge = { top: true, bottom: true }
let lastInnerScroll = 0
const EDGE_HOLD_MS = 200

const vStyle = computed(() => ({
  transform: `translateY(-${props.sectionIndex * 100}vh)`,
}))

const lastSection = computed(() => props.items.length - 1)
const activeId = computed(() => props.items[props.sectionIndex]?.id)

function scrollerAt(index) {
  const section = stage.value?.querySelectorAll('.stage__section')[index]
  return section?.querySelector('[data-scroll]') ?? null
}

function canScroll(direction) {
  const el = scrollerAt(props.sectionIndex)
  if (!el) return false
  if (direction > 0) return el.scrollTop + el.clientHeight < el.scrollHeight - 1
  return el.scrollTop > 0
}

function isNarrow() {
  return window.matchMedia('(max-width: 860px)').matches
}

function setInner(id, index) {
  const cfg = INNER[id]
  if (!cfg || isAnimating.value || index === cfg.current()) return
  isAnimating.value = true
  emit(cfg.event, index)
}

function goSection(index) {
  const clamped = Math.max(0, Math.min(lastSection.value, index))
  if (clamped === props.sectionIndex) return
  isAnimating.value = true
  emit('update:sectionIndex', clamped)
}

function step(direction) {
  if (isAnimating.value) return
  if (activeId.value === 'about' && direction > 0) {
    const about = Array.isArray(aboutRef.value)
      ? aboutRef.value[0]
      : aboutRef.value
    if (about?.leave) {
      isAnimating.value = true
      about.leave().then(() => {
        isAnimating.value = false
        goSection(props.sectionIndex + 1)
      })
      return
    }
  }
  const cfg = INNER[activeId.value]
  if (cfg) {
    const next = cfg.current() + (direction > 0 ? 1 : -1)
    if (next >= 0 && next <= cfg.last) {
      setInner(activeId.value, next)
      return
    }
  }
  goSection(props.sectionIndex + (direction > 0 ? 1 : -1))
}

function onWheel(e) {
  if (isNarrow()) return
  const direction = e.deltaY > 0 ? 1 : -1
  if (canScroll(direction)) {
    lastInnerScroll = performance.now()
    return
  }
  e.preventDefault()
  if (performance.now() - lastInnerScroll < EDGE_HOLD_MS) return
  if (Math.abs(e.deltaY) < 8) return
  step(direction)
}

function onTouchStart(e) {
  touchStartY = e.touches[0].clientY
  touchEdge = { top: !canScroll(-1), bottom: !canScroll(1) }
}

function onTouchEnd(e) {
  if (isNarrow()) return
  const delta = touchStartY - e.changedTouches[0].clientY
  if (Math.abs(delta) < 40) return
  const direction = delta > 0 ? 1 : -1
  if (direction > 0 ? !touchEdge.bottom : !touchEdge.top) return
  step(direction)
}

function onKeydown(e) {
  if (isNarrow()) return
  const direction = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)
    ? 1
    : ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)
      ? -1
      : 0
  if (!direction) return
  e.preventDefault()
  if (canScroll(direction)) {
    const el = scrollerAt(props.sectionIndex)
    el.scrollBy({ top: direction * el.clientHeight * 0.8, behavior: 'smooth' })
    return
  }
  step(direction)
}

function onTransitionEnd(e) {
  if (e.propertyName !== 'transform') return
  const t = e.target
  if (
    t.classList.contains('stage__track') ||
    t.classList.contains('work__track') ||
    t.classList.contains('career__track')
  ) {
    isAnimating.value = false
  }
}

watch(
  () => props.sectionIndex,
  (next, prev) => {
    nextTick(() => {
      const el = scrollerAt(next)
      if (el) el.scrollTop = next > prev ? 0 : el.scrollHeight
    })
  }
)

onMounted(() => {
  const el = stage.value
  el.addEventListener('wheel', onWheel, { passive: false })
  el.addEventListener('touchstart', onTouchStart, { passive: true })
  el.addEventListener('touchend', onTouchEnd, { passive: true })
})

onBeforeUnmount(() => {
  const el = stage.value
  el.removeEventListener('wheel', onWheel)
  el.removeEventListener('touchstart', onTouchStart)
  el.removeEventListener('touchend', onTouchEnd)
})
</script>

<style scoped lang="scss">
.stage {
  flex: 1;
  min-width: 0; height: 100%;
  overflow: hidden;
  background: var(--color-bg);
  outline: none;
  opacity: 0; transform: translateY(1.5rem); transition: opacity $transition-enter, transform $transition-enter; transition-delay: 0.06s;

  &.is-entered {
    opacity: 1; transform: translateY(0);
  }

  &__track {
    transition: $transition-slide; will-change: transform;
  }

  &__section {
    height: 100vh;
    overflow: hidden;
  }

  @include respond-to($bp-md) {
    height: auto;
    overflow: visible;

    &__track {
      transform: none !important;
    }

    &__section {
      height: auto;
      overflow: visible;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .stage {
    opacity: 1; transform: none; transition: none;
  }
}
</style>
