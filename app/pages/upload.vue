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
  meta: [
    { name: "keywords", content: t.value.upload.metadataKeywords.join(", ") },
  ],
});
</script>

<template>
  <main
    class="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8faf7] px-5 py-16 text-[#1e221f] selection:bg-[#6d9c46] selection:text-[#f8faf7]"
  >
    <div
      aria-hidden
      class="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.05] mix-blend-multiply"
    />

    <div aria-hidden class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        class="absolute -top-32 -left-40 size-[30rem] rounded-full border border-[#a8d878]/45"
      />
      <div
        class="absolute -right-32 -bottom-40 size-[32rem] rounded-full border border-[#c83e6b]/20"
      />
      <div
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[26rem] leading-none text-[#c83e6b]/5 select-none"
      >
        ✳
      </div>
      <div
        class="absolute -bottom-24 left-[10%] size-[16rem] rounded-full border border-[#a8d878]/35"
      />
    </div>

    <button
      type="button"
      class="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.25em] uppercase text-[#5e6660] transition-colors hover:text-[#6d9c46] sm:top-6 sm:right-8"
      @click="signOut"
    >
      <Icon name="lucide:log-out" class="size-3.5" />
      {{ t.upload.signOut }}
    </button>

    <div class="relative w-full max-w-xl">
      <div
        class="mb-6 flex items-center justify-between font-mono text-[9px] tracking-[0.3em] uppercase text-[#5e6660]"
      >
        <span class="inline-flex items-center gap-2">
          <span class="size-1.5 rounded-full bg-[#6d9c46]" />
          {{ t.upload.archiveLabel }}
        </span>
        <span>{{ t.upload.nextMemory }}</span>
      </div>

      <h1
        class="font-serif text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl"
      >
        {{ t.upload.titleLead }}
        <span
          class="bg-gradient-to-r from-[#6d9c46] via-[#c83e6b] to-[#f7b4c8] bg-clip-text italic text-transparent"
        >
          {{ t.upload.titleAccent }}
        </span>
      </h1>

      <p class="mt-4 max-w-md text-sm leading-relaxed text-[#5e6660]">
        {{ t.upload.intro }}
      </p>

      <div class="mt-8">
        <UiCard
          class="relative mx-auto w-full max-w-xl gap-0 overflow-visible rounded-none border border-[#d7ddd7] bg-[#eef1ee] py-0 text-[#1e221f] shadow-[0_22px_45px_-28px_rgba(30,34,31,0.55)] ring-0"
        >
          <span
            aria-hidden
            class="absolute -top-2.5 left-1/2 z-10 h-5 w-24 -translate-x-1/2 -rotate-2 bg-gradient-to-br from-[#a8d878]/80 to-[#f7b4c8]/75 shadow-[0_1px_2px_rgba(0,0,0,0.08)] backdrop-blur-[1px]"
          />

          <UiCardHeader class="px-6 pt-8 sm:px-9">
            <div
              class="flex items-center justify-between font-mono text-[9px] tracking-[0.3em] uppercase text-[#5e6660]"
            >
              <Icon name="lucide:heart" class="size-3 fill-[#c83e6b] text-[#c83e6b]" />
              <span>{{ t.upload.formTitle }}</span>
            </div>
          </UiCardHeader>

          <form id="add-memory-form" @submit.prevent="submit">
            <UiCardContent class="px-6 sm:px-9">
              <UiField class="gap-3" :data-invalid="!file && Boolean(error)">
                <UiFieldLabel
                  for="files"
                  class="font-mono text-[10px] tracking-[0.25em] uppercase text-[#5e6660]"
                >
                  {{ t.upload.fileLabel }}
                </UiFieldLabel>

                <label
                  for="files"
                  class="group/upload relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden border border-dashed border-[#a8d878]/70 bg-blend-surface transition-colors duration-300 hover:border-[#6d9c46] hover:bg-[#a8d878]/20"
                  :class="
                    preview
                      ? 'border-solid border-[#d7ddd7]'
                      : !file && error
                        ? 'border-[#c83e6b]'
                        : ''
                  "
                >
                  <template v-if="preview">
                    <img
                      :src="preview"
                      alt=""
                      class="absolute inset-0 h-full w-full object-cover"
                    />
                    <span
                      class="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover/upload:bg-black/25"
                    />
                    <span
                      class="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#1e221f]/80 px-3 py-1 font-mono text-[9px] tracking-[0.2em] whitespace-nowrap uppercase text-[#f8faf7] opacity-0 transition-opacity duration-300 group-hover/upload:opacity-100"
                    >
                      {{ t.upload.changePhoto }}
                    </span>
                  </template>

                  <div v-else class="flex flex-col items-center gap-3 px-6 text-center">
                    <span
                      class="flex size-12 items-center justify-center rounded-full border border-[#a8d878] bg-[#a8d878]/12 text-[#6d9c46]"
                    >
                      <Icon name="lucide:image-plus" class="size-5" />
                    </span>
                    <span class="font-serif text-lg italic text-[#1e221f]">
                      {{ t.upload.choosePhoto }}
                    </span>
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

                <UiFieldError v-if="!file && Boolean(error)" :errors="[error]" />
              </UiField>
            </UiCardContent>

            <UiCardFooter
              class="flex-col items-stretch gap-4 rounded-none border-0 bg-transparent px-6 pt-5 pb-8 sm:px-9"
            >
              <div
                v-if="saved"
                class="flex flex-wrap items-center gap-2 border border-[#a8d878]/50 bg-[#a8d878]/12 px-4 py-3 font-mono text-[10px] tracking-[0.15em] uppercase text-[#6d9c46]"
              >
                <Icon name="lucide:check" class="size-3.5" />
                <span>{{ t.upload.saved }}</span>
                <NuxtLink
                  to="/"
                  class="ml-auto inline-flex items-center gap-1 text-[#6d9c46] underline underline-offset-4 hover:text-[#c83e6b]"
                >
                  {{ t.upload.viewAlbum }}
                  <Icon name="lucide:arrow-up-right" class="size-3" />
                </NuxtLink>
              </div>

              <p
                v-if="error"
                role="alert"
                class="font-mono text-[11px] leading-relaxed text-[#c83e6b]"
              >
                {{ error }}
              </p>

              <div class="flex items-center justify-between gap-3">
                <UiButton
                  type="button"
                  variant="ghost"
                  class="h-9 gap-1.5 px-0 font-mono text-[10px] tracking-[0.2em] uppercase text-[#5e6660] hover:bg-transparent hover:text-[#6d9c46]"
                  @click="reset"
                >
                  <Icon name="lucide:rotate-ccw" class="size-3.5" />
                  {{ t.upload.reset }}
                </UiButton>

                <UiButton
                  type="submit"
                  form="add-memory-form"
                  :disabled="pending"
                  class="h-10 gap-1.5 rounded-none bg-blend-gradient px-5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#1e221f] hover:opacity-90 disabled:opacity-60"
                >
                  {{ pending ? t.upload.uploading : t.upload.submit }}
                  <Icon name="lucide:arrow-up-right" class="size-4" />
                </UiButton>
              </div>
            </UiCardFooter>
          </form>
        </UiCard>
      </div>

      <NuxtLink
        to="/"
        class="mt-6 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#5e6660] transition-colors hover:text-[#6d9c46]"
      >
        {{ t.upload.backToAlbum }}
        <Icon name="lucide:arrow-up-right" class="size-3.5" />
      </NuxtLink>
    </div>
  </main>
</template>
