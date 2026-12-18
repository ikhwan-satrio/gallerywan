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
  if (image.value?.complete) reveal();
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
          'h-full w-full object-cover opacity-0 transition-opacity duration-500 motion-reduce:transition-none',
          loaded && 'opacity-100',
        )
      "
      @load="reveal"
      @error="reveal"
    />
  </div>
</template>
