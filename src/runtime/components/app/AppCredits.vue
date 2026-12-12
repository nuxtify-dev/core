<script setup lang="ts">
import { computed, isExternalUrl, useNuxtifyConfig } from '#imports'

// App state
const nuxtifyConfig = useNuxtifyConfig()

// Component state
const creatorUrl = computed(() => nuxtifyConfig.credits?.creator?.url?.trim() ?? '')
const isExternalLink = computed(() =>
  isExternalUrl(creatorUrl.value, nuxtifyConfig.brand?.domain ?? ''),
)
</script>

<template>
  <div v-if="nuxtifyConfig.credits?.prependText || nuxtifyConfig.credits?.creator?.name || nuxtifyConfig.credits?.appendText || nuxtifyConfig.credits?.showPoweredBy">
    <small>
      <!-- Prepend text -->
      <span
        v-if="nuxtifyConfig.credits.prependText"
      >
        {{ nuxtifyConfig.credits.prependText + ' ' }}
      </span>

      <!-- Creator name -->
      <span v-if="nuxtifyConfig.credits.creator?.name">
        <NuxtLink
          v-if="creatorUrl"
          :to="creatorUrl"
          :target="isExternalLink ? '_blank' : undefined"
          :rel="isExternalLink ? 'noopener noreferrer' : ''"
          class="font-weight-bold"
        >{{ nuxtifyConfig.credits.creator.name }}</NuxtLink><span v-else>{{ nuxtifyConfig.credits.creator.name }}</span>.
      </span>

      <!-- Append text -->
      <span
        v-if="nuxtifyConfig.credits.appendText"
      >
        {{ nuxtifyConfig.credits.appendText + ' ' }}
      </span>

      <!-- Powered by -->
      <AppPoweredBy v-if="nuxtifyConfig.credits?.showPoweredBy" />
    </small>
  </div>
</template>

<style scoped>
/* Links */
:deep(a) {
  color: inherit;
  text-decoration: none;
  justify-content: start;
}
.v-btn:hover,
:deep(a:hover) {
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
