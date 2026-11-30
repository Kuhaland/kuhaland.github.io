<template>
  <div class="profile">
    <div class="profile__swing">
      <!-- Lanyard -->
      <div class="profile__lanyard"
           aria-hidden="true"
      >
        <span class="profile__strap" />
        <span class="profile__ring" />
        <span class="profile__hook" />
      </div>
      <!-- Back Card -->
      <div class="profile__back"
           aria-hidden="true"
      >
        <img class="profile__back-logo"
             :src="logo"
             alt=""
        />
      </div>
      <!-- Card -->
      <div class="profile__card">
        <div class="profile__media">
          <HorseAvatar ref="avatar"
                       class="profile__photo"
                       :butterfly="false"
                       view-box="-140 -30 680 425"
          />
          <SpeechBubble class="profile__bubble"
                        :messages="profile.greetings ?? []"
                        :active="active"
                        random
                        @show="avatar?.glance()"
                        @stop="avatar?.rest()"
          />
        </div>
        <div class="profile__body">
          <p v-if="profile.name"
             class="profile__name"
          >
            {{ profile.name }}
          </p>
          <p v-if="profile.role"
             class="profile__role"
          >
            {{ profile.role }}
          </p>
          <slot />
        </div>
        <div class="profile__foot">
          <ul class="profile__stats">
            <li v-for="s in profile.stats"
                :key="s.label"
                class="profile__stat"
                :title="s.label"
            >
              <component :is="s.href ? 'a' : 'span'"
                         class="profile__stat-link"
                         :href="s.href"
              >
                <AppIcon :name="s.icon"
                         :size="18"
                />
                <span class="profile__stat-value">{{ s.value }}</span>
              </component>
            </li>
          </ul>
          <button type="button"
                  class="profile__action"
                  @click="emit('contact')"
          >
            {{ profile.action }}
            <AppIcon name="add"
                     :size="16"
            />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'
import HorseAvatar from './HorseAvatar.vue'
import SpeechBubble from './SpeechBubble.vue'
import logo from '@/assets/images/logo.png'

defineProps({
  profile: { type: Object, required: true },
  active: { type: Boolean, default: true },
})

const emit = defineEmits(['contact'])

const avatar = ref(null)
</script>

<style scoped lang="scss">
$badge-bg: #f5f5f7;
$badge-ink: #1c1c1e;
$metal: linear-gradient(90deg, #8e9399 0%, #e9ecef 45%, #a4a9af 100%);

.profile {
  width: 100%;
  color: $badge-ink; text-shadow: none;

  &__swing {
    position: relative;
    transform-origin: 50% 0; animation: badge-sway 6s ease-in-out infinite;
  }

  &__lanyard {
    position: absolute; bottom: calc(100% - 1.25rem); left: 50%; z-index: 2;
    @include flex(column, flex-start, center);
    transform: translateX(-50%);
    pointer-events: none;
  }

  &__strap {
    position: relative;
    display: block;
    width: 1.75rem; height: 100vh;
    border-radius: 0 0 0.5rem 0.5rem;
    background: linear-gradient(90deg, #121214 0%, #2c2c30 50%, #121214 100%);

    &::after {
      content: '';
      position: absolute; bottom: 1.75rem; left: 50%;
      width: 0.5rem; height: 0.5rem;
      margin-left: -0.25rem;
      border-radius: 50%;
      background: #c9cdd2; box-shadow: inset 0 0 0 0.125rem #8e9399;
    }
  }

  &__ring {
    display: block;
    width: 1.5rem; height: 1.5rem;
    margin-top: -0.625rem;
    border: 0.25rem solid #c4c8cd; border-radius: 50%;
    box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.25);
  }

  &__hook {
    display: block;
    width: 0.75rem; height: 2rem;
    margin-top: -0.25rem;
    border-radius: 0.375rem;
    background: $metal; box-shadow: 0 0.125rem 0.375rem rgba(0, 0, 0, 0.3);
  }

  &__back {
    position: absolute; inset: 0; z-index: 0;
    overflow: hidden;
    border-radius: 1.75rem;
    background: #1c1c1e; box-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.35);
    transform: translateX(-16%) rotate(-8deg); transform-origin: 50% 0;
  }

  &__back-logo {
    position: absolute; top: 50%; left: 2.75rem;
    width: 14rem; height: auto;
    transform: translate(-50%, -50%) rotate(-90deg);
  }

  &__card {
    position: relative; z-index: 1;
    padding: 1.875rem 0.625rem 0.625rem;
    border-radius: 1.75rem;
    background: $badge-bg;
    box-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.35),
      inset 0 1px 0 rgba(255, 255, 255, 0.8);

    &::before {
      content: '';
      position: absolute; top: 0.75rem; left: 50%;
      width: 2.75rem; height: 0.5rem;
      margin-left: -1.375rem;
      border-radius: 0.25rem;
      background: rgba(0, 0, 0, 0.14); box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.2);
    }
  }

  &__media {
    position: relative;
  }

  &__bubble {
    top: 9%; left: 60%;
    max-width: 36%;
  }

  &__photo {
    display: block;
    width: 100%; aspect-ratio: 16 / 10; height: auto;
    border-radius: 1.25rem;
    clip-path: inset(0 round 1.25rem);
  }

  &__body {
    position: relative; z-index: 1;
    margin-top: -2.25rem; padding: 0.375rem 1.25rem 0;

    &::before {
      content: '';
      position: absolute; top: 0; left: 0; z-index: -1;
      width: 56%; height: 2.25rem;
      border-radius: 0 1.25rem 0 0;
      background: $badge-bg;
    }

    &::after {
      content: '';
      position: absolute; top: 1rem; left: 56%; z-index: -1;
      width: 1.25rem; height: 1.25rem;
      background: radial-gradient(circle at 100% 0, transparent 1.25rem, $badge-bg calc(1.25rem + 0.5px));
    }
  }

  &__name {
    font-size: 1.375rem; font-weight: 700; line-height: 1.35;
  }

  &__role {
    margin-bottom: 1rem;
    font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.04em; color: #8e8e93;
  }

  &__foot {
    @include flex(row, space-between, center, 0.5rem);
    flex-wrap: wrap;
    min-width: 0;
    margin: 1.25rem 1.25rem 0; padding: 0.875rem 0 0.625rem;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }

  &__stats {
    margin: 0; padding: 0;
    list-style: none;
    @include flex(row, flex-start, center, 1rem);
    min-width: 0;
  }

  &__stat {
    @include flex(row, flex-start, center, 0.375rem);
    color: #8e8e93;
  }

  &__stat-link {
    @include flex(row, flex-start, center, 0.375rem);
    min-width: 0;
    color: inherit; text-decoration: none;

    &[href]:hover .profile__stat-value {
      color: #48484d;
    }

    &:focus-visible {
      outline: 2px solid var(--color-accent); outline-offset: 2px; border-radius: 0.25rem;
    }
  }

  &__stat-value {
    font-size: 0.8125rem; font-weight: 500; letter-spacing: 0.01em; color: #8e8e93;
    transition: color $transition-base;
  }

  &__action {
    @include flex(row, center, center, 0.25rem);
    flex-shrink: 0;
    max-width: 100%;
    padding: 0.5rem 0.875rem;
    white-space: nowrap;
    border: none; border-radius: 62.4375rem;
    background: $badge-ink;
    box-shadow: 0 0.375rem 0.875rem rgba(0, 0, 0, 0.22),
      inset 0 1px 0 rgba(255, 255, 255, 0.12);
    font: inherit; font-size: 0.875rem; font-weight: 600; color: #fff;
    cursor: pointer; transition: background $transition-base, transform $transition-base;

    &:hover {
      background: #3a3a3e;
      transform: translateY(-0.0625rem);
    }

    &:focus-visible {
      outline: 2px solid var(--color-accent); outline-offset: 2px;
    }
  }

  @media (max-height: 820px) {
    &__photo {
      aspect-ratio: 16 / 8;
    }

    &__role {
      margin-bottom: 0.75rem;
    }

    &__foot {
      margin-top: 1rem;
    }
  }
}

@keyframes badge-sway {
  0%, 100% { transform: rotate(-1deg); }
  50% { transform: rotate(1deg); }
}

@media (prefers-reduced-motion: reduce) {
  .profile__swing {
    animation: none;
  }
}
</style>
