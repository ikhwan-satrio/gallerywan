<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from "cn";

const props = defineProps<{
  src: string;
  alt: string;
  class?: HTMLAttributes["class"];
}>();

const image = ref<HTMLImageElement | null>(null);
const loaded = ref(false);

function reveal() {
  loaded.value = true;
}

onMounted(() => {
  const el = image.value;
  if (!el) return;

  // Cached images (or failed ones) can fire before Vue attaches its listener.
  if (el.complete) {
    reveal();
    return;
  }

  el.addEventListener("load", reveal, { once: true });
  el.addEventListener("error", reveal, { once: true });
});
</script>

<template>
  <div :class="cn('relative overflow-hidden bg-muted', props.class)">
    <img
      ref="image"
      :src="src"
      :alt="alt"
      loading="lazy"
      decoding="async"
      :class="
        cn(
          'h-full w-full object-cover duration-700 ease-in-out transition-all group-hover:scale-[1.03]',
          loaded ? 'scale-100 blur-0 grayscale-0' : 'scale-105 blur-2xl grayscale',
        )
      "
      @load="reveal"
      @error="reveal"
    />
  </div>
</template>
