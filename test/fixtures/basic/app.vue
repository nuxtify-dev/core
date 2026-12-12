<template>
  <v-app>
    <AppAnnouncement />
    <v-main>
      <div>basic</div>
      <AppCredits />
    </v-main>
  </v-app>
</template>

<script setup>
const route = useRoute()
const nuxtifyConfig = useNuxtifyConfig()
nuxtifyConfig.credits.creator.url = route.query.creatorUrl !== undefined
  ? String(route.query.creatorUrl)
  : 'https://github.com/creator-studio'

const analytics = useAnalytics()
analytics.userSignUp()
analytics.userSignIn()
analytics.userSignOut()
analytics.userUpgrade('test_premium')
</script>
