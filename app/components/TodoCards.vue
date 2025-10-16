<script setup lang="ts">
const props = defineProps<{
  item: string;
  status: boolean;
  loading?: boolean;
}>();
</script>

<template>
  <UPageCard class="w-80" :title="props.item" :description="props.status? 'completed' : 'pending'">
    <!-- <USkeleton v-if="props.loading" class="w-full h-full" /> -->
    <slot />
  </UPageCard>
</template>
