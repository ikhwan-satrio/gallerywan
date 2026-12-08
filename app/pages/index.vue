<script setup lang="ts">
import type { GalleryPhoto } from "#shared/types/gallery";
import {
  formatDate,
  formatNumber,
  formatShortDate,
} from "#shared/utils/i18n";

const { locale, t } = useDictionary();

const tilts = [
  "-rotate-[1.6deg]",
  "rotate-[1.1deg]",
  "-rotate-[0.7deg]",
  "rotate-[1.8deg]",
  "-rotate-[1.2deg]",
];

const tapeTilts = [
  "-rotate-[3deg]",
  "rotate-[2deg]",
  "-rotate-[1.5deg]",
  "rotate-[3deg]",
  "-rotate-[2.5deg]",
];

function formatName(name: string, untitled: string) {
  return name.replace(/[_-]+/g, " ").trim() || untitled;
}

const { data } = await useAsyncData<{ resources: GalleryPhoto[] }>(
  "gallery",
  () => $fetch("/api/gallery"),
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

const story = computed(() =>
  t.value.gallery.storyInFrames(String(earliest.value?.getFullYear() ?? "—")),
);
const photoCount = computed(() =>
  formatNumber(count.value, locale.value).padStart(2, "0"),
);
const countLabel = computed(
  () =>
    `${formatNumber(count.value, locale.value)} ${
      count.value === 1 ? t.value.gallery.frameOne : t.value.gallery.frameMany
    }`,
);
const latestLabel = computed(
  () =>
    latest.value
      ? (formatShortDate(latest.value, locale.value) ?? t.value.gallery.undated)
      : "—",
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
  meta: [
    { name: "keywords", content: t.value.gallery.metadataKeywords.join(", ") },
  ],
});
</script>

<template>
  <main
    class="relative min-h-screen overflow-hidden bg-[#f8faf7] text-[#1e221f] selection:bg-[#6d9c46] selection:text-[#f8faf7]"
  >
    <div
      aria-hidden
      class="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.05] mix-blend-multiply"
    />

    <span
      class="absolute top-1/2 left-3 hidden -translate-y-1/2 -rotate-90 font-mono text-[9px] tracking-[0.5em] whitespace-nowrap uppercase text-[#5e6660]/70 xl:block"
    >
      {{ story }}
    </span>

    <div aria-hidden class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        class="absolute -top-24 -right-40 size-[34rem] rounded-full border border-[#a8d878]/45"
      />
      <div
        class="absolute -top-8 -right-24 size-[22rem] rounded-full border border-[#c83e6b]/20"
      />
      <div
        class="absolute top-[38rem] -left-24 size-[28rem] rounded-full border border-[#a8d878]/35"
      />
      <div
        class="absolute right-[12%] top-[24rem] font-serif text-[10rem] leading-none text-[#c83e6b]/5 select-none"
      >
        ✳
      </div>
      <div
        class="absolute -bottom-32 left-[18%] size-[18rem] rounded-full border border-[#f7b4c8]/40"
      />
    </div>

    <div class="relative mx-auto w-full max-w-[1440px] px-5 pt-6 pb-16 sm:px-8 lg:px-12">
      <div
        class="flex items-center justify-between border-b border-[#d7ddd7] pb-4 font-mono text-[10px] tracking-[0.3em] uppercase text-[#5e6660]"
      >
        <span class="inline-flex items-center gap-2">
          <span class="size-1.5 rounded-full bg-[#6d9c46]" />
          {{ t.gallery.archiveLabel }}
        </span>
        <span>MMXXVI</span>
      </div>

      <header class="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-8">
          <p class="font-mono text-[10px] tracking-[0.35em] uppercase text-[#5e6660]">
            {{ t.gallery.volume }}
          </p>

          <h1
            class="mt-5 font-serif text-[clamp(3.4rem,9vw,7.5rem)] leading-[0.86] tracking-[-0.045em]"
          >
            {{ t.gallery.titleLead }}
            <span
              class="bg-gradient-to-r from-[#6d9c46] via-[#c83e6b] to-[#f7b4c8] bg-clip-text italic text-transparent"
            >
              {{ t.gallery.titleAccent }}
            </span>
          </h1>

          <svg
            aria-hidden
            viewBox="0 0 320 16"
            fill="none"
            class="mt-4 h-3 w-56 sm:w-64"
          >
            <defs>
              <linearGradient id="squiggle" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#a8d878" />
                <stop offset="55%" stop-color="#c83e6b" />
                <stop offset="100%" stop-color="#f7b4c8" />
              </linearGradient>
            </defs>
            <path
              d="M2 11c44-7 91-9 142-5 38 3 88 4 174-4"
              stroke="url(#squiggle)"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>

          <p
            class="mt-7 max-w-md text-pretty text-sm leading-relaxed text-[#5e6660] sm:text-base"
          >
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
              <dd class="text-[#1e221f]">{{ earliest?.getFullYear() ?? "—" }}</dd>
            </div>
            <div class="flex items-center justify-between py-3">
              <dt>{{ t.gallery.latestFrame }}</dt>
              <dd class="text-[#1e221f]">{{ latestLabel }}</dd>
            </div>
          </dl>

          <NuxtLink
            to="/upload"
            class="mt-6 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.25em] uppercase text-[#6d9c46] underline-offset-4 transition-colors hover:text-[#c83e6b] hover:underline"
          >
            {{ t.gallery.addMemory }}
            <Icon name="lucide:arrow-up-right" class="size-3.5" />
          </NuxtLink>

          <div class="mt-8 hidden items-center gap-4 lg:flex">
            <div
              class="flex size-20 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-[#a8d878] bg-[#a8d878]/12 text-[#6d9c46]"
            >
              <span class="font-mono text-[7px] tracking-[0.25em] uppercase">
                {{ t.gallery.stampEst }}
              </span>
              <span class="font-serif text-xl leading-none italic">
                {{ earliest?.getFullYear() ?? "—" }}
              </span>
              <span class="mt-0.5 font-mono text-[7px] tracking-[0.25em] uppercase">
                {{ t.gallery.stampArchive }}
              </span>
            </div>
            <p class="max-w-[9rem] font-serif text-sm leading-snug italic text-[#5e6660]">
              {{ t.gallery.stampNote }}
            </p>
          </div>
        </div>
      </header>

      <div class="mt-16 flex items-center gap-4">
        <span class="font-mono text-[10px] tracking-[0.3em] uppercase text-[#5e6660]">
          {{ t.gallery.collection }}
        </span>
        <span
          class="h-px flex-1 bg-gradient-to-r from-[#a8d878] via-[#d7ddd7] to-[#f7b4c8]"
        />
        <span class="font-mono text-[10px] tracking-[0.3em] uppercase text-[#5e6660]">
          {{ countLabel }}
        </span>
      </div>

      <div
        v-if="count === 0"
        class="relative mt-10 overflow-hidden border border-dashed border-[#d7ddd7] px-6 py-24 text-center"
      >
        <span
          aria-hidden
          class="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[16rem] leading-none italic text-[#c83e6b]/5 select-none"
        >
          {{ t.gallery.titleAccent.charAt(0) }}
        </span>
        <div class="relative">
          <p class="font-mono text-[10px] tracking-[0.3em] uppercase text-[#5e6660]">
            {{ t.gallery.emptyEyebrow }}
          </p>
          <h2 class="mt-4 font-serif text-4xl italic tracking-tight">
            {{ t.gallery.emptyTitle }}
          </h2>
          <p class="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#5e6660]">
            {{ t.gallery.emptyBody }}
          </p>
          <NuxtLink
            to="/upload"
            class="mt-6 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.25em] uppercase text-[#6d9c46] underline-offset-4 transition-colors hover:text-[#c83e6b] hover:underline"
          >
            {{ t.gallery.addMemory }}
            <Icon name="lucide:arrow-up-right" class="size-3.5" />
          </NuxtLink>
        </div>
      </div>

      <div v-else class="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
        <div
          v-for="(img, index) in photos"
          :key="img.public_id"
          class="mb-10 break-inside-avoid animate-in fade-in-0 duration-700 [animation-fill-mode:both] motion-reduce:animate-none"
          :style="{ animationDelay: `${Math.min(index * 60, 540)}ms` }"
        >
          <UiCard
            class="group relative gap-0 overflow-visible rounded-none border-0 bg-[#eef1ee] py-0 text-[#1e221f] shadow-[0_22px_45px_-28px_rgba(30,34,31,0.55)] ring-0 transition-transform duration-500 ease-out hover:rotate-0"
            :class="tilts[index % tilts.length]"
          >
            <span
              aria-hidden
              class="absolute -top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 bg-gradient-to-br from-[#a8d878]/75 to-[#f7b4c8]/70 shadow-[0_1px_2px_rgba(0,0,0,0.08)] backdrop-blur-[1px]"
              :class="tapeTilts[index % tapeTilts.length]"
            />

            <UiCardContent class="px-3 pt-3">
              <div
                class="overflow-hidden bg-[#eef1ee]"
                :style="{ aspectRatio: `${img.width} / ${img.height}` }"
              >
                <ImageFrame
                  :src="img.secure_url || img.url"
                  :alt="t.gallery.memoryAlt(formatDate(img.created_at, locale) ?? t.gallery.undated)"
                  class="h-full w-full saturate-[0.9] transition-all duration-500 group-hover:saturate-100"
                />
              </div>
            </UiCardContent>

            <UiCardFooter
              class="flex items-end justify-between gap-3 rounded-none border-0 bg-transparent px-4 pt-4 pb-5"
            >
              <div class="min-w-0">
                <p class="font-serif text-[15px] leading-snug italic text-[#1e221f]">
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
              <Icon
                name="lucide:heart"
                class="size-3.5 shrink-0 text-[#c83e6b]/50 transition-colors group-hover:text-[#c83e6b]"
              />
            </UiCardFooter>
          </UiCard>
        </div>
      </div>

      <footer
        class="mt-20 flex flex-col items-center gap-4 border-t border-[#d7ddd7] pt-8 text-center"
      >
        <span class="bg-blend-gradient inline-flex size-6 items-center justify-center text-[#1e221f]">
          ✳
        </span>
        <p class="font-serif text-2xl italic text-[#1e221f]">
          {{ t.gallery.toBeContinued }}
        </p>
        <p class="font-mono text-[9px] tracking-[0.35em] uppercase text-[#5e6660]">
          {{ t.gallery.madeWithLove }}
        </p>
      </footer>
    </div>
  </main>
</template>
