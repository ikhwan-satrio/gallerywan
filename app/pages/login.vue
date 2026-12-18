<script setup lang="ts">
const { t } = useDictionary();
const route = useRoute();

const {
  data: auth,
  status,
  error: loadError,
} = await useAsyncData("auth-status", () => $fetch<{ configured: boolean }>("/api/auth"));
const configured = computed(() => auth.value?.configured ?? false);

const password = ref("");
const error = ref("");
const pending = ref(false);

const next = computed(() => {
  const value = typeof route.query.next === "string" ? route.query.next : "";
  return value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")
    ? value
    : "/upload";
});

async function submit() {
  pending.value = true;
  error.value = "";

  try {
    const result = await $fetch<{ next: string }>("/api/login", {
      method: "POST",
      body: { password: password.value, next: next.value },
    });

    await navigateTo(result.next || "/upload");
  } catch (e: unknown) {
    const data = (e as { data?: { message?: string } })?.data;
    error.value = data?.message || t.value.login.errorPassword;
  } finally {
    pending.value = false;
  }
}

useSeoMeta({
  title: t.value.login.metadataTitle,
  description: t.value.login.metadataDescription,
  ogTitle: t.value.login.metadataTitle,
  ogDescription: t.value.login.metadataDescription,
  ogUrl: "/login",
  robots: "noindex, follow",
  twitterCard: "summary",
  twitterTitle: t.value.login.metadataTitle,
  twitterDescription: t.value.login.metadataDescription,
});

useHead({
  meta: [{ name: "keywords", content: t.value.login.metadataKeywords.join(", ") }],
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

    <div class="relative w-full max-w-sm">
      <div class="border border-[#d7ddd7] bg-[#eef1ee] px-7 py-10 shadow-sm sm:px-9">
        <p class="font-mono text-[9px] tracking-[0.25em] uppercase text-[#5e6660]">
          {{ t.login.eyebrow }}
        </p>

        <h1 class="mt-6 font-serif text-4xl leading-[0.95] tracking-[-0.03em]">
          {{ t.login.welcomeLead }}
          <br />
          <span class="font-serif italic text-[#3f6b28]">
            {{ t.login.welcomeAccent }}
          </span>
        </h1>

        <p class="mt-4 text-sm leading-relaxed text-[#5e6660]">
          {{ t.login.description }}
        </p>

        <form v-if="configured" class="mt-8" @submit.prevent="submit">
          <div class="space-y-2">
            <UiLabel
              for="password"
              class="font-mono text-[10px] tracking-[0.2em] uppercase text-[#5e6660]"
            >
              {{ t.login.secretWord }}
            </UiLabel>
            <UiInput
              id="password"
              v-model="password"
              name="password"
              type="password"
              required
              autofocus
              autocomplete="current-password"
              :aria-invalid="Boolean(error)"
              class="h-11 rounded-none border-[#d7ddd7] bg-transparent px-3 shadow-none focus-visible:border-[#3f6b28] focus-visible:ring-[#3f6b28]/25 aria-invalid:border-[#a32e57] aria-invalid:ring-[#a32e57]/20"
            />
          </div>

          <p
            v-if="error"
            role="alert"
            class="mt-3 font-mono text-[11px] leading-relaxed text-[#a32e57]"
          >
            {{ error }}
          </p>

          <UiButton
            type="submit"
            :disabled="pending"
            class="mt-6 h-11 w-full bg-[#3f6b28] font-mono text-[10px] tracking-[0.25em] text-white uppercase hover:bg-[#34591f] disabled:opacity-60"
          >
            {{ pending ? t.login.submitting : t.login.submit }}
          </UiButton>
        </form>

        <div
          v-else-if="status === 'error' || loadError"
          role="alert"
          class="mt-8 border border-dashed border-[#a32e57] p-4 font-mono text-[11px] leading-relaxed text-[#a32e57]"
        >
          {{ loadError?.message || t.login.loadError }}
        </div>

        <div
          v-else-if="!configured"
          role="status"
          class="mt-8 border border-dashed border-[#3f6b28] bg-[#3f6b28]/5 p-4 font-mono text-[11px] leading-relaxed text-[#5e6660]"
        >
          <p class="text-[#3f6b28]">{{ t.login.configTitle }}</p>
          <p class="mt-2">{{ t.login.configBody }}</p>
        </div>

        <div
          v-else
          role="status"
          class="mt-8 font-mono text-[11px] tracking-[0.2em] uppercase text-[#5e6660]"
        >
          {{ t.login.loading }}
        </div>
      </div>

      <NuxtLink
        to="/"
        class="mt-4 inline-flex min-h-11 items-center font-mono text-[10px] tracking-[0.2em] uppercase text-[#5e6660] transition-colors hover:text-[#3f6b28]"
      >
        {{ t.login.seeAlbum }}
      </NuxtLink>
    </div>
  </main>
</template>
