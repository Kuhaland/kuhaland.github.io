<template>
  <section ref="root"
           class="section"
  >
    <!-- Background -->
    <CodeTyping class="section__bg" />
    <!-- Content -->
    <div class="section__inner">
      <ProfileCard class="section__card"
                   :profile="item.profile"
                   :active="active"
                   @contact="emit('contact')"
      >
        <h1 class="section__title">
          <span v-for="line in titleLines"
                :key="line"
                class="section__title-line"
          >
            {{ line }}
          </span>
        </h1>
        <SentenceText class="section__summary"
                      :text="item.summary"
        />
        <ul v-if="item.keywords?.length"
            class="section__keywords"
        >
          <li v-if="item.badge"
              class="section__keyword section__keyword--ai"
          >
            <AppIcon name="auto_awesome"
                     :size="14"
                     fill
            />
            {{ item.badge }}
          </li>
          <li v-for="keyword in item.keywords"
              :key="keyword"
              class="section__keyword"
          >
            {{ keyword }}
          </li>
        </ul>
      </ProfileCard>
    </div>
    <!-- Scroll Indicator -->
    <div class="section__scroll"
         aria-hidden="true"
    >
      <span class="section__mouse">
        <span class="section__wheel" />
      </span>
      <span class="section__scroll-text">Scroll</span>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { gsap } from '../../plugins/gsap.js'
import AppIcon from '../AppIcon.vue'
import CodeTyping from './CodeTyping.vue'
import SentenceText from '../SentenceText.vue'
import ProfileCard from '../ProfileCard.vue'
import { useSectionReveal } from '../../composables/useSectionReveal.js'

const props = defineProps({
  item: { type: Object, required: true },
  active: { type: Boolean, default: false },
})

const emit = defineEmits(['contact'])

const root = ref(null)

const titleLines = computed(() =>
  String(props.item.headline ?? '').split(/(?<=,)\s*/)
)

function cardEl() {
  return root.value?.querySelector('.section__card')
}

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function enter() {
  const el = cardEl()
  if (!el) return
  gsap.killTweensOf(el)
  gsap.set(el, { clearProps: 'transform,opacity' })
  if (reducedMotion()) return
  gsap.set(el, {
    y: -window.innerHeight * 0.7,
    opacity: 0,
    rotation: 0,
    transformOrigin: '50% 0%',
  })
  gsap
    .timeline({ delay: 0.5 })
    .to(el, { opacity: 1, duration: 0.15, ease: 'none' }, 0)
    .to(el, { y: 18, duration: 0.42, ease: 'power3.in' }, 0)
    .addLabel('snap')
    .to(el, { scaleY: 0.97, scaleX: 1.015, duration: 0.07, ease: 'power2.out' }, 'snap')
    .to(el, { scaleY: 1, scaleX: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' }, 'snap+=0.07')
    .to(el, { y: 0, duration: 1.1, ease: 'elastic.out(1, 0.32)' }, 'snap')
    .fromTo(
      el,
      { rotation: 4 },
      { rotation: 0, duration: 1.6, ease: 'elastic.out(1, 0.28)', immediateRender: false },
      'snap'
    )
}

watch(
  () => props.active,
  (active) => {
    if (active) nextTick(enter)
  },
  { immediate: true }
)

useSectionReveal(root, () => props.active)

function leave() {
  const el = cardEl()
  if (!el || reducedMotion()) {
    return Promise.resolve()
  }
  gsap.killTweensOf(el)
  gsap.set(el, { rotation: 0, scaleX: 1, scaleY: 1 })
  return new Promise((resolve) => {
    gsap
      .timeline()
      .to(el, { y: 20, duration: 0.16, ease: 'power2.out' })
      .to(el, {
        y: () => -window.innerHeight * 0.7,
        opacity: 0,
        duration: 0.5,
        ease: 'back.in(2)',
      })
      .add(resolve, '-=0.2')
  })
}

defineExpose({ leave })
</script>

<style scoped lang="scss">
@include section-styles;

.section {
  overflow: hidden;
  background: linear-gradient(135deg, #1e1b4b 0%, #7a2a8f 60%, #c13584 100%);

  &::before {
    z-index: 1;
    background: linear-gradient(
      120deg,
      rgba(15, 12, 41, 0.72) 0%,
      rgba(15, 12, 41, 0.45) 45%,
      rgba(15, 12, 41, 0.15) 100%
    );
  }

  &__bg {
    z-index: 0;
  }

  &__inner {
    z-index: 2;
  }

  &__title {
    font-size: 1.375rem; line-height: 1.4;
  }

  &__title-line {
    display: block;
  }

  &__summary {
    margin-top: 0.625rem;
    font-size: 0.9375rem; line-height: 1.7; color: #5a5a60;
  }

  &__keywords {
    margin: 1rem 0 0; padding: 0;
    list-style: none;
    @include flex(row, flex-start, center, 0.375rem);
    flex-wrap: wrap;
  }

  &__keyword {
    padding: 0.25rem 0.625rem;
    border: 1px solid rgba(28, 28, 30, 0.16); border-radius: 62.4375rem;
    font-size: 0.75rem; font-weight: 500; line-height: 1.4; color: #48484d; white-space: nowrap;

    &--ai {
      @include flex(row, flex-start, center, 0.25rem);
      border-color: transparent;
      background: linear-gradient(135deg, #8b3fd1 0%, #c13584 100%);
      font-weight: 700; color: #fff;
    }
  }

  &__inner {
    @include flex(row, flex-end, center);
    flex: 1;
    padding-left: 38rem;
    text-shadow: none;
  }

  &__card {
    width: 100%; min-width: 18rem; max-width: 30rem;
  }

  &__scroll {
    position: absolute; bottom: 2rem; left: calc((100% + var(--nav-space, 0px)) / 2); z-index: 2;
    @include flex(column, center, center, 0.5rem);
    transform: translateX(-50%);
    color: rgba(255, 255, 255, 0.7); text-shadow: none;
    pointer-events: none;
    animation: scroll-appear 0.6s ease 1.4s both;
  }

  &__mouse {
    position: relative;
    display: block;
    width: 1.5rem; height: 2.375rem;
    border: 2px solid currentColor; border-radius: 0.875rem;
  }

  &__wheel {
    position: absolute; top: 0.4375rem; left: 50%;
    width: 0.25rem; height: 0.5rem;
    margin-left: -0.125rem;
    border-radius: 0.125rem;
    background: currentColor;
    animation: scroll-wheel 1.6s ease-in-out infinite;
  }

  &__scroll-text {
    font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase;
  }

  @media (max-width: 1180px) {
    &__bg :deep(.code-typing__list) {
      font-size: 0.8125rem;
    }

    &__inner {
      padding-left: 29rem;
    }
  }

  @media (max-height: 820px) {
    &__title {
      font-size: 1.25rem;
    }

    &__summary {
      margin-top: 0.5rem;
      font-size: 0.875rem;
    }

    &__keywords {
      margin-top: 0.75rem;
    }
  }
}

@include respond-to($bp-md) {
  .section__inner {
    justify-content: center;
    padding-left: 0;
  }

  .section__card {
    width: 100%; max-width: 30rem;
  }
}

@keyframes scroll-wheel {
  0% {
    opacity: 0; transform: translateY(0);
  }

  30% {
    opacity: 1;
  }

  100% {
    opacity: 0; transform: translateY(0.75rem);
  }
}

@keyframes scroll-appear {
  from {
    opacity: 0; transform: translate(-50%, 0.5rem);
  }

  to {
    opacity: 1; transform: translate(-50%, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .section__scroll {
    animation: none;
  }

  .section__wheel {
    animation: none;
  }
}
</style>
