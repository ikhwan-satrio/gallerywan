<script setup lang="ts">
import type { GalleryPhoto } from "#shared/types/gallery";
import { formatDate, formatNumber, formatShortDate } from "#shared/utils/i18n";

const { locale, t } = useDictionary();

const tilts = ["-rotate-[1.2deg]", "rotate-[0.8deg]", "-rotate-[0.5deg]", "rotate-[1.2deg]"];

function formatName(name: string, untitled: string) {
  return name.replace(/[_-]+/g, " ").trim() || untitled;
}

const { data, status, refresh } = await useAsyncData<{ resources: GalleryPhoto[] }>("gallery", () =>
  $fetch("/api/gallery"),
);

const photos = computed(() => data.value?.resources ?? []);
const count = computed(() => photos.value.length);
const timestamps = computed(() =>
  photos.value
    .map((img) => new Date(img.created_at).getTime())
    .filter((time) => !Number.isNaN(time)),
);
const earliest = computed(() =>
  timestamps.value.length ? new Date(Math.min(...timestamps.value)) : null,
);
const latest = computed(() =>
  timestamps.value.length ? new Date(Math.max(...timestamps.value)) : null,
);

const photoCount = computed(() => formatNumber(count.value, locale.value).padStart(2, "0"));
const countLabel = computed(
  () =>
    `${formatNumber(count.value, locale.value)} ${
      count.value === 1 ? t.value.gallery.frameOne : t.value.gallery.frameMany
    }`,
);
const latestLabel = computed(() =>
  latest.value ? (formatShortDate(latest.value, locale.value) ?? t.value.gallery.undated) : "",
);

useSeoMeta({
  title: t.value.gallery.metadataTitle,
  description: t.value.gallery.metadataDescription,
  ogTitle: t.value.gallery.metadataTitle,
  ogDescription: t.value.gallery.metadataDescription,
  ogUrl: "/",
  twitterCard: "summary",
  twitterTitle: t.value.gallery.metadataTitle,
  twitterDescription: t.value.gallery.metadataDescription,
});

useHead({
  meta: [{ name: "keywords", content: t.value.gallery.metadataKeywords.join(", ") }],
});
</script>

<template>
  <main class="relative min-h-screen bg-[#f8faf7] text-[#1e221f] selection:bg-[#a8d878]">
    <div
      aria-hidden
      class="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.04] mix-blend-multiply"
    />

    <div class="relative mx-auto w-full max-w-[1280px] px-5 pt-6 pb-16 sm:px-8 lg:px-12">
      <div
        class="flex items-center justify-between border-b border-[#d7ddd7] pb-4 font-mono text-[10px] tracking-[0.25em] uppercase text-[#5e6660]"
      >
        <span>{{ t.gallery.archiveLabel }}</span>
        <span>{{ new Date().getFullYear() }}</span>
      </div>

      <header class="mt-14 grid gap-10 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-8">
          <p class="font-mono text-[10px] tracking-[0.3em] uppercase text-[#5e6660]">
            {{ t.gallery.volume }}
          </p>

          <h1
            class="mt-5 font-serif text-[clamp(3.4rem,9vw,7rem)] leading-[0.88] tracking-[-0.04em]"
          >
            {{ t.gallery.titleLead }}
            <span class="font-serif italic text-[#3f6b28]">
              {{ t.gallery.titleAccent }}
            </span>
          </h1>

          <p class="mt-6 max-w-md text-sm leading-relaxed text-[#5e6660] sm:text-base">
            {{ t.gallery.intro }}
          </p>
        </div>

        <div class="lg:col-span-4 lg:pb-2">
          <dl
            class="divide-y divide-[#d7ddd7] border-y border-[#d7ddd7] font-mono text-[10px] tracking-[0.2em] uppercase text-[#5e6660]"
          >
            <div class="flex items-center justify-between py-3">
              <dt>{{ t.gallery.photographs }}</dt>
              <dd class="text-[#1e221f]">{{ photoCount }}</dd>
            </div>
            <div class="flex items-center justify-between py-3">
              <dt>{{ t.gallery.firstFrame }}</dt>
              <dd class="text-[#1e221f]">{{ earliest?.getFullYear() ?? "" }}</dd>
            </div>
            <div class="flex items-center justify-between py-3">
              <dt>{{ t.gallery.latestFrame }}</dt>
              <dd class="text-[#1e221f]">{{ latestLabel }}</dd>
            </div>
          </dl>

          <NuxtLink
            to="/upload"
            class="mt-4 inline-flex min-h-11 items-center font-mono text-[10px] tracking-[0.25em] uppercase text-[#3f6b28] underline-offset-4 transition-colors hover:text-[#a32e57] hover:underline"
          >
            {{ t.gallery.addMemory }}
          </NuxtLink>
        </div>
      </header>

      <div class="mt-14 flex items-center gap-4">
        <span class="font-mono text-[10px] tracking-[0.3em] uppercase text-[#5e6660]">
          {{ t.gallery.collection }}
        </span>
        <span class="h-px flex-1 bg-[#d7ddd7]" />
        <span class="font-mono text-[10px] tracking-[0.3em] uppercase text-[#5e6660]">
          {{ countLabel }}
        </span>
      </div>

      <div
        v-if="status === 'error'"
        role="alert"
        class="mt-8 flex min-h-24 flex-wrap items-center justify-center gap-4 border border-dashed border-[#a32e57]/60 bg-[#a32e57]/5 px-6 py-10 text-center"
      >
        <p class="text-sm text-[#1e221f]">{{ t.gallery.loadError }}</p>
        <button
          type="button"
          class="min-h-11 border border-[#3f6b28] px-4 font-mono text-[10px] tracking-[0.25em] uppercase text-[#3f6b28] hover:bg-[#3f6b28] hover:text-white"
          @click="refresh()"
        >
          {{ t.gallery.retry }}
        </button>
      </div>

      <div
        v-else-if="status === 'pending'"
        role="status"
        class="mt-8 border border-dashed border-[#d7ddd7] px-6 py-24 text-center font-mono text-[10px] tracking-[0.3em] uppercase text-[#5e6660]"
      >
        {{ t.gallery.loading }}
      </div>

      <div
        v-else-if="count === 0"
        class="mt-8 border border-dashed border-[#d7ddd7] bg-[#eef1ee]/60 px-6 py-24 text-center"
      >
        <p class="font-mono text-[10px] tracking-[0.3em] uppercase text-[#5e6660]">
          {{ t.gallery.emptyEyebrow }}
        </p>
        <h2 class="mt-4 font-serif text-4xl tracking-tight">{{ t.gallery.emptyTitle }}</h2>
        <p class="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#5e6660]">
          {{ t.gallery.emptyBody }}
        </p>
        <NuxtLink
          to="/upload"
          class="mt-4 inline-flex min-h-11 items-center font-mono text-[10px] tracking-[0.25em] uppercase text-[#3f6b28] underline-offset-4 transition-colors hover:text-[#a32e57] hover:underline"
        >
          {{ t.gallery.addMemory }}
        </NuxtLink>
      </div>

      <div v-else class="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
        <div v-for="(img, index) in photos" :key="img.public_id" class="mb-8 break-inside-avoid">
          <UiCard
            class="group gap-0 rounded-none border-0 bg-[#eef1ee] py-0 text-[#1e221f] shadow-[0_18px_38px_-30px_rgba(30,34,31,0.55)] ring-0 transition-transform duration-500 ease-out hover:rotate-0 motion-reduce:transition-none"
            :class="tilts[index % tilts.length]"
          >
            <UiCardContent class="px-3 pt-3">
              <div
                class="overflow-hidden bg-[#eef1ee]"
                :style="{ aspectRatio: `${img.width} / ${img.height}` }"
              >
                <ImageFrame
                  :src="img.secure_url || img.url"
                  :alt="
                    t.gallery.memoryAlt(formatDate(img.created_at, locale) ?? t.gallery.undated)
                  "
                  class="h-full w-full"
                />
              </div>
            </UiCardContent>

            <UiCardFooter
              class="flex items-end justify-between gap-3 rounded-none border-0 bg-transparent px-4 pt-4 pb-5"
            >
              <div class="min-w-0">
                <p class="font-serif text-[15px] leading-snug text-[#1e221f]">
                  {{ formatDate(img.created_at, locale) ?? t.gallery.undated }}
                </p>
                <p
                  class="mt-1 truncate font-mono text-[9px] tracking-[0.18em] uppercase text-[#5e6660]"
                >
                  {{ t.gallery.numberPrefix }}
                  {{ String(index + 1).padStart(3, "0") }} ·
                  {{ formatName(img.display_name, t.gallery.untitled) }}
                </p>
              </div>
            </UiCardFooter>
          </UiCard>
        </div>
      </div>

      <footer class="mt-20 flex flex-col items-center gap-3 border-t border-[#d7ddd7] pt-8">
        <p class="font-serif text-xl text-[#1e221f]">{{ t.gallery.toBeContinued }}</p>
        <p class="font-mono text-[9px] tracking-[0.3em] uppercase text-[#5e6660]">
          {{ t.gallery.madeWithLove }}
        </p>
      </footer>
    </div>
  </main>
</template>
