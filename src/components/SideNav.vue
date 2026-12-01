<template>
  <aside ref="root"
         class="sidenav"
         :class="{ 'sidenav--collapsed': collapsed, 'is-entered': entered }"
  >
    <!-- Logo -->
    <div class="sidenav__top">
      <button type="button"
              class="sidenav__logo"
              aria-label="메인으로 이동"
              @click="emit('select', homeIndex)"
      >
        <img class="sidenav__logo-img"
             src="@/assets/images/logo.png"
             alt="kuhaland"
        />
      </button>
    </div>
    <!-- Menu -->
    <nav class="sidenav__nav">
      <div class="sidenav__list">
        <span class="sidenav__indicator"
              :style="indicatorStyle"
        />
        <button v-for="{ item, i } in navItems"
                :key="item.id"
                :ref="(el) => setItem(el, i)"
                class="sidenav__item"
                :class="{ 'sidenav__item--active': i === activeIndex }"
                :aria-label="collapsed ? item.label : null"
                @click="emit('select', i)"
                @mouseenter="showTip($event, item.label)"
                @mouseleave="hideTip"
                @focus="showTip($event, item.label)"
                @blur="hideTip"
        >
          <AppIcon class="sidenav__icon"
                   :name="item.icon"
                   :size="22"
          />
          <span v-show="!collapsed"
                class="sidenav__label"
          >
            {{ item.label }}
          </span>
        </button>
      </div>
    </nav>
    <!-- Footer -->
    <div class="sidenav__foot">
      <button class="sidenav__collapse"
              :aria-label="collapsed ? '메뉴 펼치기' : '메뉴 접기'"
              :title="collapsed ? '메뉴 펼치기' : '메뉴 접기'"
              @click="emit('toggle')"
      >
        <AppIcon :name="collapsed ? 'keyboard_double_arrow_right' : 'keyboard_double_arrow_left'"
                 :size="18"
        />
      </button>
    </div>
    <!-- Tooltip -->
    <Teleport to="body">
      <span class="sidenav-tip"
            :class="{ 'is-visible': tip.visible, 'is-moving': tip.moving }"
            :style="{ top: `${tip.top}px`, left: `${tip.left}px` }"
            aria-hidden="true"
      >
        {{ tip.text }}
      </span>
    </Teleport>
  </aside>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  items: { type: Array, required: true },
  activeIndex: { type: Number, default: 0 },
  collapsed: { type: Boolean, default: false },
  entered: { type: Boolean, default: false },
})

const emit = defineEmits(['select', 'toggle'])

const HOME_ID = 'about'

const root = ref(null)
const itemEls = ref([])
const homeIndex = computed(() =>
  Math.max(0, props.items.findIndex((item) => item.id === HOME_ID))
)
const navItems = computed(() =>
  props.items
    .map((item, i) => ({ item, i }))
    .filter(({ item }) => item.id !== HOME_ID)
)
const tip = reactive({ text: '', top: 0, left: 0, visible: false, moving: false })
let hideTimer = null

function showTip(e, text) {
  if (!props.collapsed || window.matchMedia('(max-width: 860px)').matches) return
  clearTimeout(hideTimer)
  const item = e.currentTarget.getBoundingClientRect()
  const nav = root.value.getBoundingClientRect()
  tip.moving = tip.visible
  tip.text = text
  tip.top = item.top + item.height / 2
  tip.left = nav.right + 12
  tip.visible = true
}

function hideTip() {
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    tip.visible = false
  }, 80)
}
const indicatorStyle = ref({ opacity: 0 })

function setItem(el, i) {
  if (el) itemEls.value[i] = el
}

function updateIndicator() {
  const el = itemEls.value[props.activeIndex]
  if (!el) {
    indicatorStyle.value = { opacity: 0 }
    return
  }
  indicatorStyle.value = {
    transform: `translateY(${el.offsetTop}px)`,
    height: `${el.offsetHeight}px`,
    opacity: 1,
  }
}

watch(
  () => [props.activeIndex, props.collapsed],
  () => nextTick(updateIndicator)
)

watch(
  () => props.collapsed,
  (collapsed) => {
    if (!collapsed) hideTip()
  }
)

onMounted(() => {
  nextTick(updateIndicator)
  window.addEventListener('resize', updateIndicator)
})

onBeforeUnmount(() => {
  clearTimeout(hideTimer)
  window.removeEventListener('resize', updateIndicator)
})
</script>

<style scoped lang="scss">
.sidenav {
  position: fixed; top: 1.5rem; bottom: 1.5rem; left: 1.5rem; z-index: 10;
  width: $lnb-width-expanded; min-width: 8.5rem;
  @include flex(column);
  padding: 1.25rem 0.875rem;
  border-radius: 2rem;
  background: rgba(24, 24, 28, 0.58); backdrop-filter: blur(1.5rem) saturate(140%); -webkit-backdrop-filter: blur(1.5rem) saturate(140%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  color: #fff;
  overflow: hidden;
  transform: translateX(calc(-100% - 2rem)); opacity: 0;
  transition: $transition-lnb, transform $transition-enter,
    opacity $transition-enter;

  &.is-entered {
    transform: translateX(0); opacity: 1;
  }

  &--collapsed {
    width: $lnb-width-collapsed; min-width: $lnb-width-collapsed;
  }

  &__top {
    @include flex(row, center, center);
    min-height: 2.75rem;
    margin-bottom: 1.75rem;
  }

  &__logo {
    @include flex(row, center, center);
    min-width: 0;
    padding: 0.25rem;
    border: none; border-radius: var(--radius-md);
    background: none;
    cursor: pointer; transition: opacity $transition-base;

    &:hover {
      opacity: 0.8;
    }

    &:focus-visible {
      outline: 2px solid var(--color-accent); outline-offset: 2px;
    }

    .sidenav--collapsed & {
      justify-content: center;
      width: 100%;
    }
  }

  &__logo-img {
    display: block;
    height: 1.875rem; width: auto; max-width: 100%;
    object-fit: contain;

    .sidenav--collapsed & {
      height: auto; width: 100%;
    }
  }

  &__collapse {
    @include icon-button(2rem, 62.4375rem);
    align-self: center;
    color: rgba(255, 255, 255, 0.55);
    transition: $transition-base;

    &:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.08);
    }
  }

  &__list {
    position: relative;
    @include flex(column, flex-start, stretch, 0.375rem);
  }

  &__indicator {
    position: absolute; left: 0; right: 0; top: 0;
    border-radius: var(--radius-md);
    background: rgba(255, 255, 255, 0.14);
    transition: transform $transition-nav, height $transition-nav,
      opacity $transition-base;
    pointer-events: none;
    z-index: 0;
  }

  &__item {
    position: relative; z-index: 1;
    @include flex(row, flex-start, center, 0.875rem);
    padding: 0.75rem;
    border-radius: var(--radius-md);
    color: rgba(255, 255, 255, 0.6); font-size: 0.9375rem; font-weight: 500;
    transition: color $transition-base;

    &:hover {
      color: rgba(255, 255, 255, 0.9);
    }

    &--active {
      color: #fff;
    }

    .sidenav--collapsed & {
      justify-content: center;
    }
  }

  &__icon {
    flex-shrink: 0;
  }

  &__label {
    @include truncate;
  }

  &__foot {
    @include flex(column, flex-start, stretch, 0.625rem);
    margin-top: auto; padding-top: 1.125rem;
  }

  @include respond-to($bp-md) {
    position: sticky; top: 0.75rem; bottom: auto; left: auto;
    flex-direction: row; align-items: center; gap: 0.75rem;
    margin: 0.75rem 0.75rem 0; padding: 0.5rem 0.5rem 0.5rem 1rem;
    border-radius: 62.4375rem;
    background: rgba(24, 24, 28, 0.78);

    &,
    &--collapsed {
      width: auto; min-width: 0;
    }

    &__top,
    .sidenav--collapsed &__top {
      flex-direction: row;
      min-height: 0;
      margin-bottom: 0;
    }

    &__logo-img,
    .sidenav--collapsed &__logo-img {
      height: 1.375rem; width: auto;
    }

    &__collapse {
      display: none;
    }

    &__nav {
      flex: 1;
      min-width: 0;
      overflow-x: auto; scrollbar-width: none;
    }

    &__list {
      flex-direction: row; flex-wrap: nowrap; gap: 0.125rem;
      width: max-content;
      margin-left: auto;
    }

    &__item &__label {
      display: inline !important;
    }

    &__item,
    .sidenav--collapsed &__item {
      flex-shrink: 0;
      padding: 0.5rem 0.75rem;
      border-radius: 62.4375rem;
      font-size: 0.875rem; white-space: nowrap;
    }

    &__item &__icon {
      display: none;
    }

    &__indicator {
      display: none;
    }

    &__item--active {
      background: rgba(255, 255, 255, 0.14);
    }

    &__foot {
      display: none;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .sidenav {
    transform: none; opacity: 1; transition: $transition-lnb;
  }
}

.sidenav-tip {
  position: fixed; z-index: 30;
  padding: 0.5rem 0.875rem;
  border-radius: 0.625rem; border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(24, 24, 28, 0.92); backdrop-filter: blur(0.75rem); -webkit-backdrop-filter: blur(0.75rem);
  box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.3);
  font-size: 0.875rem; font-weight: 600; line-height: 1.3; color: #fff; white-space: nowrap;
  pointer-events: none;
  opacity: 0; transform: translate(-0.75rem, -50%); clip-path: inset(0 100% 0 0 round 0.625rem);
  transition: opacity 0.2s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    clip-path 0.35s cubic-bezier(0.22, 1, 0.36, 1);

  &.is-moving {
    transition: opacity 0.2s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      clip-path 0.35s cubic-bezier(0.22, 1, 0.36, 1), top 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &.is-visible {
    opacity: 1; transform: translate(0, -50%); clip-path: inset(0 0 0 0 round 0.625rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sidenav-tip {
    transform: translate(0, -50%); clip-path: none;
    transition: opacity 0.2s ease;
  }
}
</style>
