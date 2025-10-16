<script setup lang="ts">
import { useUsersStore } from "~/stores/users";
// import { getUserListData } from "~/api/user";

// const {
//   data: userList,
//   isLoading: userLoading,
//   error: error,
// } = useQuery<User[]>({
//   key: ["usersList"],
//   query: getUserListData,
// });
const {
  data: usersList,
  isLoading: userLoading,
  error,
  // refetch,
} = useUsersStore().getUserListQuery();
</script>
<template>
  <div class="flex flex-col gap-4 mt-3">
    <h1 class="text-4xl font-bold mb-4 text-center">Users</h1>
    <UAlert v-if="userLoading" title="Loading..." color="info" />
    <UContainer class="flex flex-wrap gap-4">
      <Cards
        v-for="user in usersList"
        :key="user.id"
        :title="user.name"
        :description="user.username"
        :loading="userLoading"
      >
        <div>
          <p class="text-gray-500">{{ user.email }}</p>
          <p class="text-gray-500">{{ user.phone }}</p>
          <p class="text-gray-500">{{ user.website }}</p>
          <!-- <UButton
            class="w-[75px] float-right"
            variant="ghost"
            size="xs"
            tabindex="-1"
            @click="refetch()"
            >Refresh</UButton
          > -->
          <UButton
            class="w-[75px] float-right"
            variant="ghost"
            size="xs"
            :to="`/user/${user?.id}`"
            tabindex="-1"
            >View User</UButton
          >
        </div>
      </Cards>
      <UAlert v-if="error" :title="error?.message" color="error" />
    </UContainer>
  </div>
</template>
