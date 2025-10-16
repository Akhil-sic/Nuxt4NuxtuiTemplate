<script setup lang="ts">
import * as z from 'zod'
import  { addTodoAction } from '~/api/todos';

const toast = useToast()

const _addTodoSchema = z.object({
  todo: z.string().max(200, 'Todo must be at most 200 characters').min(1, "Todo is required"),
  completed: z.boolean().default(false),
  userId: z.number().int({ message: 'userId must be an integer' })
})

export type AddTodoSchema = z.output<typeof _addTodoSchema>

const state = reactive<AddTodoSchema>({
  todo: '',
  completed: false,
  userId: 0
})

const open =ref(false);

const { 
  mutate: createTodo, 
  error: isError,
  isLoading: todoLoading,
 } = useMutation({
  mutation: (payload: AddTodoSchema) => addTodoAction(payload),
  onSuccess(data) {
  console.log('retun',data);
  toast.add({ title: 'Success', description: 'Todo created.', color: 'success' })
  },

  onError() {
    toast.add({ title: 'Error', description: String(isError.value) || 'Failed to create todo', color: 'error' })
  },
})

const customCloseHandler = () => {
  // Your custom logic here (e.g., logging, cleanup, etc.)
  open.value = false  // Close the modal if needed
}
</script>

<template>
  <UModal :overlay="false" :dismissible="false" :close="{ onClick: customCloseHandler }" title="Add Todo">
    <UButton label="Add Todo" color="neutral" variant="subtle" />

    <template #body>
      <Placeholder class="h-48" />
      <UForm :schema="_addTodoSchema" :state="state" class="space-y-4" @submit="(event) => createTodo(event.data)">
    <UFormField label="Todo Name" name="todo">
      <!-- <UInput v-model="state.email" /> -->
      <UInput v-model="state.todo" />
    </UFormField>

    <UFormField label="User Id" name="userId">
      <UInput v-model="state.userId" type="number"/>
    </UFormField>

    <UButton type="submit" :loading="todoLoading">
      Add
    </UButton>
  </UForm>
    </template>
  </UModal>
</template>