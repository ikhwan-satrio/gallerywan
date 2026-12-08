<script setup lang="ts">
const { t } = useDictionary();
const route = useRoute();

const { data: auth } = await useAsyncData("auth-status", () =>
  $fetch<{ configured: boolean }>("/api/auth"),
);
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
  meta: [
    { name: "keywords", content: t.value.login.metadataKeywords.join(", ") },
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
        class="absolute -bottom-24 left-[12%] size-[16rem] rounded-full border border-[#a8d878]/35"
      />
    </div>

    <div class="relative w-full max-w-sm">
      <div
        class="absolute -top-2.5 left-1/2 z-10 h-5 w-24 -translate-x-1/2 -rotate-2 bg-gradient-to-br from-[#a8d878]/80 to-[#f7b4c8]/75 shadow-[0_1px_2px_rgba(0,0,0,0.08)] backdrop-blur-[1px]"
      />

      <div
        class="relative border border-[#d7ddd7] bg-[#eef1ee] px-7 py-10 shadow-[0_22px_45px_-28px_rgba(30,34,31,0.55)] sm:px-9"
      >
        <div
          class="flex items-center justify-between font-mono text-[9px] tracking-[0.3em] uppercase text-[#5e6660]"
        >
          <span>{{ t.login.eyebrow }}</span>
          <Icon name="lucide:heart" class="size-3 fill-[#c83e6b] text-[#c83e6b]" />
        </div>

        <h1 class="mt-6 font-serif text-4xl leading-[0.95] tracking-[-0.03em]">
          {{ t.login.welcomeLead }}
          <br />
          <span
            class="bg-gradient-to-r from-[#6d9c46] via-[#c83e6b] to-[#f7b4c8] bg-clip-text italic text-transparent"
          >
            {{ t.login.welcomeAccent }}
          </span>
        </h1>

        <p class="mt-4 text-sm leading-relaxed text-[#5e6660]">
          {{ t.login.description }}
        </p>

        <form v-if="configured" class="mt-8" @submit.prevent="submit">
          <input type="hidden" name="next" :value="next" />

          <div class="space-y-2">
            <UiLabel
              for="password"
              class="font-mono text-[10px] tracking-[0.25em] uppercase text-[#5e6660]"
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
              placeholder="••••••••"
              :aria-invalid="Boolean(error)"
              class="h-11 rounded-none border-[#a8d878]/70 bg-transparent px-3 font-mono text-sm shadow-none focus-visible:border-[#6d9c46] focus-visible:ring-[#a8d878]/35 aria-invalid:border-[#c83e6b] aria-invalid:ring-[#c83e6b]/20 dark:bg-transparent"
            />
          </div>

          <p
            v-if="error"
            role="alert"
            class="mt-3 font-mono text-[11px] leading-relaxed text-[#c83e6b]"
          >
            {{ error }}
          </p>

          <UiButton
            type="submit"
            :disabled="pending"
            class="mt-6 h-11 w-full gap-1.5 rounded-none bg-blend-gradient font-mono text-[10px] tracking-[0.25em] text-[#1e221f] uppercase hover:opacity-90 disabled:opacity-60"
          >
            {{ pending ? t.login.submitting : t.login.submit }}
            <Icon name="lucide:arrow-right" class="size-4" />
          </UiButton>
        </form>

        <div
          v-else
          class="mt-8 border border-dashed border-[#a8d878]/60 bg-[#a8d878]/8 p-4 font-mono text-[11px] leading-relaxed text-[#5e6660]"
        >
          <p class="text-[#6d9c46]">{{ t.login.configTitle }}</p>
          <p class="mt-2">{{ t.login.configBody }}</p>
        </div>
      </div>

      <NuxtLink
        to="/"
        class="mt-6 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#5e6660] transition-colors hover:text-[#6d9c46]"
      >
        {{ t.login.seeAlbum }}
        <Icon name="lucide:arrow-up-right" class="size-3.5" />
      </NuxtLink>
    </div>
  </main>
</template>
