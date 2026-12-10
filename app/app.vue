<script setup lang="ts">
const { locale } = useDictionary();

const siteName = "Our Memories";
const siteDescription =
  "A tender private love archive of the ordinary days we never want to forget — soft light, quiet moments, and the little pieces of us kept safe forever.";

useHead({
  htmlAttrs: { lang: locale.value },
  title: "Our Memories — A Private Love Archive",
  link: [{ rel: "icon", href: "/favicon.ico" }],
});

useSeoMeta({
  description: siteDescription,
  ogSiteName: siteName,
  ogType: "website",
  ogLocale: ogLocale(locale.value),
  twitterCard: "summary",
});

useHead({
  meta: [
    {
      name: "keywords",
      content: [
        "kenangan ikhwan",
        "private photo album",
        "couple memories",
        "love story archive",
        "romantic scrapbook",
        "shared photo journal",
        "memories of us",
        "keepsake album",
        "our little archive",
      ].join(", "),
    },
  ],
});
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
