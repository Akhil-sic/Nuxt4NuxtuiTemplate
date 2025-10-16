
export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export interface AddTodo {
  todo: string;
  completed: boolean;
  userId: number;
}

interface TodosResponse {
  limit:number;
  skip:number;
  todos: Todo[];
  total:number;
}

const getTodosData = async () => {
const { $apiv1 } = useNuxtApp();
  const data = await $apiv1<TodosResponse>("/todos?limit=20&skip=5", { method: "GET" });
  return data.todos;
};

const getTodoById = async (id:string) => {
const { $apiv1 } = useNuxtApp();
  const data = await $apiv1<Todo>(`/todos/${id}`, { method: "GET" });
  return data;
};

const addTodoAction = async (addTodoData : AddTodo) => {
const { $apiv1 } = useNuxtApp();
  console.log('api innn');
  
  const data = await $apiv1<Todo>("todos/add", { 
    method: "POST",
    body: addTodoData,
  });
  return data;
};


export { getTodosData, getTodoById, addTodoAction};
