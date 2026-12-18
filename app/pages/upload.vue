<script setup lang="ts">
const { t } = useDictionary();

const fileInput = ref<HTMLInputElement | null>(null);
const preview = ref<string | null>(null);
const file = ref<File | null>(null);
const error = ref("");
const saved = ref(false);
const pending = ref(false);

function onPick(event: Event) {
  const input = event.target as HTMLInputElement;
  const picked = input.files?.[0] ?? null;

  if (preview.value) URL.revokeObjectURL(preview.value);
  file.value = picked;
  preview.value = picked ? URL.createObjectURL(picked) : null;
  saved.value = false;
  error.value = "";
}

function reset() {
  if (preview.value) URL.revokeObjectURL(preview.value);
  file.value = null;
  preview.value = null;
  error.value = "";
  saved.value = false;
  if (fileInput.value) fileInput.value.value = "";
}

async function submit() {
  error.value = "";
  saved.value = false;

  if (!file.value) {
    error.value = t.value.upload.errors.required;
    return;
  }

  pending.value = true;

  try {
    const body = new FormData();
    body.append("files", file.value);

    await $fetch("/api/upload", { method: "POST", body });

    reset();
    saved.value = true;
    clearNuxtData("gallery");
  } catch (e: unknown) {
    const data = (e as { data?: { message?: string } })?.data;
    error.value = data?.message || t.value.upload.errors.failed;
  } finally {
    pending.value = false;
  }
}

async function signOut() {
  await $fetch("/api/logout", { method: "POST" });
  await navigateTo("/login");
}

onBeforeUnmount(() => {
  if (preview.value) URL.revokeObjectURL(preview.value);
});

useSeoMeta({
  title: t.value.upload.metadataTitle,
  description: t.value.upload.metadataDescription,
  ogTitle: t.value.upload.metadataTitle,
  ogDescription: t.value.upload.metadataDescription,
  ogUrl: "/upload",
  robots: "noindex, nofollow",
  twitterCard: "summary",
  twitterTitle: t.value.upload.metadataTitle,
  twitterDescription: t.value.upload.metadataDescription,
});

useHead({
  meta: [{ name: "keywords", content: t.value.upload.metadataKeywords.join(", ") }],
});
</script>

<template>
  <main
    class="relative flex min-h-screen items-center justify-center bg-[#f8faf7] px-5 py-16 text-[#1e221f]"
  >
    <div
      aria-hidden
      class="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.04] mix-blend-multiply"
    />

    <button
      type="button"
      class="absolute top-3 right-3 z-20 inline-flex min-h-11 items-center gap-1.5 font-mono text-[9px] tracking-[0.25em] uppercase text-[#5e6660] transition-colors hover:text-[#3f6b28] sm:top-5 sm:right-7"
      @click="signOut"
    >
      <Icon name="lucide:log-out" aria-hidden="true" class="size-3.5" />
      {{ t.upload.signOut }}
    </button>

    <div class="relative w-full max-w-xl">
      <div
        class="mb-6 flex items-center justify-between font-mono text-[9px] tracking-[0.25em] uppercase text-[#5e6660]"
      >
        <span>{{ t.upload.archiveLabel }}</span>
        <span>{{ t.upload.nextMemory }}</span>
      </div>

      <h1 class="font-serif text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl">
        {{ t.upload.titleLead }}
        <span class="font-serif italic text-[#3f6b28]">
          {{ t.upload.titleAccent }}
        </span>
      </h1>

      <p class="mt-4 max-w-md text-sm leading-relaxed text-[#5e6660]">
        {{ t.upload.intro }}
      </p>

      <UiCard
        class="mt-8 gap-0 rounded-none border border-[#d7ddd7] bg-[#eef1ee] py-0 shadow-sm ring-0"
      >
        <UiCardHeader class="px-6 pt-8 sm:px-9">
          <p class="font-mono text-[9px] tracking-[0.25em] uppercase text-[#5e6660]">
            {{ t.upload.formTitle }}
          </p>
        </UiCardHeader>

        <form id="add-photo-form" @submit.prevent="submit">
          <UiCardContent class="px-6 sm:px-9">
            <UiField class="gap-3">
              <UiFieldLabel
                for="files"
                class="font-mono text-[10px] tracking-[0.2em] uppercase text-[#5e6660]"
              >
                {{ t.upload.fileLabel }}
              </UiFieldLabel>

              <label
                for="files"
                class="group/upload relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden border border-dashed border-[#3f6b28] transition-colors hover:bg-[#3f6b28]/5"
                :class="preview ? 'border-solid border-[#d7ddd7]' : error ? 'border-[#a32e57]' : ''"
              >
                <template v-if="preview">
                  <img :src="preview" alt="" class="absolute inset-0 h-full w-full object-cover" />
                  <span
                    class="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#1e221f]/85 px-3 py-1 font-mono text-[9px] tracking-[0.2em] whitespace-nowrap uppercase text-[#f8faf7] opacity-0 transition-opacity group-hover/upload:opacity-100 group-focus-within/upload:opacity-100"
                  >
                    {{ t.upload.changePhoto }}
                  </span>
                </template>

                <div v-else class="flex flex-col items-center gap-3 px-6 text-center">
                  <Icon name="lucide:image-plus" aria-hidden="true" class="size-6 text-[#3f6b28]" />
                  <span class="font-serif text-lg text-[#1e221f]">{{ t.upload.choosePhoto }}</span>
                  <span class="font-mono text-[9px] tracking-[0.2em] uppercase text-[#5e6660]">
                    {{ t.upload.fileHint }}
                  </span>
                </div>

                <input
                  id="files"
                  ref="fileInput"
                  name="files"
                  type="file"
                  accept="image/*"
                  class="sr-only"
                  @change="onPick"
                />
              </label>
            </UiField>
          </UiCardContent>

          <UiCardFooter
            class="flex-col items-stretch gap-4 rounded-none border-0 px-6 pt-5 pb-8 sm:px-9"
          >
            <p
              v-if="saved"
              role="status"
              class="flex flex-wrap items-center gap-2 border border-[#3f6b28] bg-[#3f6b28]/5 px-4 py-3 font-mono text-[10px] tracking-[0.15em] uppercase text-[#3f6b28]"
            >
              <Icon name="lucide:check" aria-hidden="true" class="size-3.5" />
              <span>{{ t.upload.saved }}</span>
              <NuxtLink
                to="/"
                class="min-h-11 ml-auto inline-flex items-center underline underline-offset-4"
              >
                {{ t.upload.viewAlbum }}
              </NuxtLink>
            </p>

            <p
              v-if="error"
              role="alert"
              class="font-mono text-[11px] leading-relaxed text-[#a32e57]"
            >
              {{ error }}
            </p>

            <div class="flex items-center justify-between gap-3">
              <UiButton
                type="button"
                variant="ghost"
                class="min-h-11 gap-1.5 px-0 font-mono text-[10px] tracking-[0.2em] uppercase text-[#5e6660] hover:bg-transparent hover:text-[#3f6b28]"
                @click="reset"
              >
                {{ t.upload.reset }}
              </UiButton>

              <UiButton
                type="submit"
                form="add-photo-form"
                :disabled="pending"
                class="min-h-11 gap-1.5 bg-[#3f6b28] px-5 font-mono text-[10px] tracking-[0.2em] text-white uppercase hover:bg-[#34591f] disabled:opacity-60"
              >
                {{ pending ? t.upload.uploading : t.upload.submit }}
              </UiButton>
            </div>
          </UiCardFooter>
        </form>
      </UiCard>

      <NuxtLink
        to="/"
        class="mt-4 inline-flex min-h-11 items-center font-mono text-[10px] tracking-[0.2em] uppercase text-[#5e6660] transition-colors hover:text-[#3f6b28]"
      >
        {{ t.upload.backToAlbum }}
      </NuxtLink>
    </div>
  </main>
</template>
