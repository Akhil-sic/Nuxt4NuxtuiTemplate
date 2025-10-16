<script setup lang="ts">
import { getTodosData, type Todo } from "~/api/todos";
import Navbar from "~/components/Navbar.vue";
import TodoCards from "~/components/TodoCards.vue";


const {
  data: todos,
  isLoading: todosLoading,
  error: todosError,
} = useQuery<Todo[]>({
  key: ["todos"],
  query: getTodosData,
//   enabled: !cachedUserList, // Only fetch if not cached
});


</script>
<template>
  <div class="flex flex-col gap-4 mt-3">
    <Navbar />
    <h1 class="text-4xl font-bold mb-4 text-center">Todos</h1>
    <UAlert v-if="todosLoading" title="Loading..." color="info" />
    <UContainer class="flex flex-wrap gap-4">
      <TodoCards v-for="todo in todos" :key="todo.id" :item="todo.todo" :status="todo.completed"
        :loading="todosLoading">
        <div>
          <p class="text-gray-500">{{todo.todo}}</p>
          <!-- <p class="text-gray-500">{{ todo.phone }}</p>
          <p class="text-gray-500">{{ todo.website }}</p> -->
          <!-- <UButton
            class="w-[75px] float-right"
            variant="ghost"
            size="xs"
            tabindex="-1"
            @click="refetch()"
            >Refresh</UButton>-->
          <UButton class="w-[75px] float-right" variant="ghost" size="xs" :to="`/todos/${todo.id}`" tabindex="-1">View
            Todo</UButton>
        </div>
      </TodoCards>
      <UAlert v-if="todosError" :title="todosError?.message" color="error" />
    </UContainer>
  </div>
</template>