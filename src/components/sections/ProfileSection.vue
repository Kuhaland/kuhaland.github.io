<template>
  <section ref="root"
           class="pf"
           data-scroll
  >
    <!-- Header -->
    <header class="pf__head reveal">
      <h1 class="pf__title">{{ item.labelEn }}</h1>
      <SentenceText class="pf__sub"
                    :text="item.headline"
      />
    </header>
    <!-- Content -->
    <div class="pf__grid">
      <!-- User Card -->
      <article class="pf__card pf__card--user pf__slide"
               data-from="left"
      >
        <div class="pf__avatar">
          <div class="pf__avatar-frame">
            <HorseAvatar ref="avatar"
                         class="pf__avatar-img"
                         :label="`${item.name} 프로필 이미지`"
            />
            <SpeechBubble v-if="item.showBubble"
                          class="pf__bubble"
                          align="end"
                          :messages="item.greetings ?? []"
                          :active="active"
                          @show="avatar?.glance()"
                          @stop="avatar?.rest()"
            />
          </div>
        </div>
        <div class="pf__intro">
          <h2 class="pf__name">{{ item.name }}</h2>
          <p class="pf__role">{{ item.role }}</p>
          <SentenceText v-if="item.outro"
                        class="pf__outro"
                        :text="item.outro"
          />
        </div>
      </article>
      <!-- Bio Card -->
      <article class="pf__card pf__card--bio pf__slide"
               data-from="right"
      >
        <div class="pf__card-head">
          <h2 class="pf__card-title">Bio &amp; other details</h2>
          <span class="pf__dot"
                aria-hidden="true"
          />
        </div>
        <dl class="pf__details">
          <div v-for="h in item.highlights"
               :key="h.label"
               class="pf__field"
          >
            <dt class="pf__label">{{ h.label }}</dt>
            <dd class="pf__value">{{ h.value }}</dd>
          </div>
          <div class="pf__field">
            <dt class="pf__label">Availability</dt>
            <dd class="pf__value pf__value--status">
              <span v-for="a in item.availability"
                    :key="a"
                    class="pf__status"
              >{{ a }}</span>
            </dd>
          </div>
          <div class="pf__field">
            <dt class="pf__label">핵심 역량</dt>
            <dd class="pf__value pf__value--tags">
              {{ item.strengths.map((s) => `#${s.replace(/\s/g, '')}`).join(', ') }}
            </dd>
          </div>
        </dl>
      </article>
      <!-- Skills Card -->
      <article class="pf__card pf__card--skills pf__slide"
               data-from="left"
      >
        <h2 class="pf__card-title">Skills</h2>
        <div class="pf__skill-groups">
          <section v-for="g in item.skills"
                   :key="g.group"
                   class="pf__skill-group"
          >
            <h3 class="pf__skill-label">{{ g.group }}</h3>
            <ul class="pf__chips">
              <li v-for="s in g.items"
                  :key="s"
                  class="pf__chip"
              >{{ s }}</li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import HorseAvatar from '../HorseAvatar.vue'
import SentenceText from '../SentenceText.vue'
import SpeechBubble from '../SpeechBubble.vue'
import { useSectionReveal } from '../../composables/useSectionReveal.js'
import { useScrollReveal } from '../../composables/useScrollReveal.js'

const props = defineProps({
  item: { type: Object, required: true },
  active: { type: Boolean, default: false },
})

const root = ref(null)
const avatar = ref(null)
useSectionReveal(root, () => props.active, { stagger: 0.08 })
useScrollReveal(root, () => props.active, { selector: '.pf__slide' })
</script>

<style scoped lang="scss">
.pf {
  --pf-bg: #1c1c1f; --pf-card: #222226; --pf-line: #34343a; --pf-text: #f4f4f5; --pf-muted: #8e8e96; --pf-green: #7ee26b;

  height: 100vh;
  overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--pf-line) transparent;
  padding: 3.5rem 3.5rem 5rem; padding-left: calc(var(--nav-space, 0px) + 3.5rem);
  transition: padding-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: var(--pf-bg);
  color: var(--pf-text);

  &__head {
    max-width: 72rem;
    padding-bottom: 1.75rem;
    border-bottom: 1px dashed var(--pf-line);
  }

  &__title {
    font-size: 2.75rem; font-weight: 700; letter-spacing: -0.02em;
  }

  &__sub {
    margin-top: 0.75rem;
    font-size: 1.1875rem; line-height: 1.7; color: #b4b4bc;
  }

  &__grid {
    @include flex(column, flex-start, stretch, 1.75rem);
    max-width: 72rem;
    margin-top: 2.25rem;
  }

  &__card {
    min-width: 0;
    padding: 2.25rem 2.5rem;
    border-radius: 1.25rem;
    background: var(--pf-card);
    border: 1px solid var(--pf-line);

    &--user {
      @include flex(row, flex-start, center, 3rem);
    }
  }

  &__avatar {
    flex-shrink: 0;
    filter: drop-shadow(0 1rem 1.5rem rgba(0, 0, 0, 0.35));
  }

  &__avatar-frame {
    position: relative;
    width: 15rem; aspect-ratio: 1;
  }

  &__avatar-img {
    width: 100%; height: 100%;
    border-radius: 50%; border: 0.75rem solid #3a3a40;
    clip-path: circle(50%);
  }

  &__bubble {
    right: -0.75rem; bottom: 88%; z-index: 2;
    width: 13rem;
  }

  &__intro {
    min-width: 0;
  }

  &__name {
    font-size: 2.25rem; font-weight: 700; letter-spacing: -0.02em;
  }

  &__role {
    margin-top: 0.375rem;
    font-size: 1.125rem; font-weight: 500; color: var(--pf-green);
  }

  &__outro {
    margin-top: 1.25rem;
    font-size: 1.125rem; line-height: 1.75; color: #c4c4cc;
  }

  &__card-head {
    @include flex(row, space-between, center);
  }

  &__card-title {
    font-size: 1.5rem; font-weight: 700;
  }

  &__dot {
    width: 0.75rem; height: 0.75rem;
    border-radius: 50%;
    background: var(--pf-green); box-shadow: 0 0 0 0.25rem rgba(126, 226, 107, 0.15);
  }

  &__details {
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 3rem;
    margin: 1.25rem 0 0; padding: 0;
  }

  &__field {
    display: flex; flex-direction: column; justify-content: center;
    padding: 1.25rem 0;
    border-bottom: 1px solid var(--pf-line);
  }

  &__label {
    font-size: 0.9375rem; color: var(--pf-muted);
  }

  &__value {
    margin: 0.5rem 0 0;
    font-size: 1.125rem; line-height: 1.6; color: var(--pf-text);

    &--tags {
      color: #d4d4d8;
    }

    &--status {
      display: flex; flex-wrap: wrap; gap: 0.5rem;
    }
  }

  &__status {
    @include flex(row, flex-start, center, 0.5rem);
    display: inline-flex;
    padding: 0.4375rem 1rem;
    border-radius: 62.4375rem;
    background: rgba(126, 226, 107, 0.12);
    font-size: 0.9375rem; font-weight: 600; color: var(--pf-green);

    &::before {
      content: '';
      width: 0.5rem; height: 0.5rem;
      border-radius: 50%;
      background: currentColor;
    }
  }

  &__skill-groups {
    display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.75rem 2rem;
    margin-top: 1.5rem;
  }

  &__skill-group {
    min-width: 0;
    padding-left: 1rem;
    border-left: 2px solid var(--pf-line);

    &:first-child {
      grid-column: span 2;
    }
  }

  &__skill-label {
    font-size: 0.875rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--pf-green);
  }

  &__chips {
    margin: 0.75rem 0 0; padding: 0;
    list-style: none;
    display: flex; flex-wrap: wrap; gap: 0.5rem;
  }

  &__chip {
    padding: 0.5rem 0.875rem;
    border-radius: 0.5rem;
    background: #2c2c31;
    border: 1px solid var(--pf-line);
    font-size: 1rem; font-weight: 500; color: #d4d4d8;
  }

  @include respond-to($bp-md) {
    height: auto;
    overflow: visible clip;
    padding: 2.5rem 1.25rem;

    &__title {
      font-size: 2.25rem;
    }

    &__card {
      padding: 1.75rem 1.5rem;

      &--user {
        flex-direction: column; gap: 1.5rem;
        text-align: center;
      }
    }

    &__avatar-frame {
      width: 12rem;
    }

    &__details {
      grid-template-columns: 1fr;
    }

    &__skill-groups {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}
</style>
