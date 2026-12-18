<script setup lang="ts">
const { locale } = useDictionary();

useHead({
  htmlAttrs: { lang: locale.value },
  link: [{ rel: "icon", href: "/favicon.ico" }],
});
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
