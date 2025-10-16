<script setup lang="ts">
import {getTodoById ,type Todo } from '~/api/todos';

const route = useRoute()

const id =route.params.id as string;

const {
  data: todo,
  isLoading: todoLoading,
  error: todoError,
} = useQuery<Todo>({
  key: ["todos", id],
  query: () =>  getTodoById(id),
  enabled: !!id,
})

const todo_status = computed(() => (todo.value?.completed ? 'completed' : 'pending'));

</script>
<template>
    <UContainer class="flex flex-col mt-3">
    <UPageCard v-if="todo" :title="todo.todo" :description="todo_status">
      <p class="text-gray-500">{{ todo.todo }}</p>
      <p class="text-gray-500">{{ todo_status }}</p>
      <div class="flex justify-end gap-2">
        <UButton to="/" icon="i-lucide-chevron-left">Back</UButton>
        <UButton icon="i-lucide-edit">Edit</UButton>
      </div>
    </UPageCard>
    <UAlert v-else-if="todoLoading" title="Loading..." color="primary" />
    <UAlert
      v-else-if="todoError"
      :title="todoError.message"
      color="error"
    />
    <UAlert v-else title="User not found" color="warning" />
  </UContainer>
</template>