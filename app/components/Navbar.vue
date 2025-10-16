<script setup lang="ts">
import AddTodo from './AddTodo.vue';
// import type { TabsItem } from '@nuxt/ui'

// const items: TabsItem[] = [
//   {
//     label: 'Add Todo',
//     value: 'addTodo'
//   }
// ]
</script>

<template>
  <UDashboardNavbar title="Inbox">
    <template #leading>
      <UDashboardSidebarCollapse />
    </template>

    <template #trailing>
      <UBadge label="4" variant="subtle" />
    </template>

    <template #right>
    <AddTodo/>
      <!-- <UTabs :items="items" default-value="all" size="sm" class="w-40" :content="false" /> -->
    </template>
  </UDashboardNavbar>
</template>