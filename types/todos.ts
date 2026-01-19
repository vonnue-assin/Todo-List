export type TodoItem = {
  id: string;
  title: string;
  description: string;
  label: string;
  inProgress: boolean;
  date: number;
  completed: boolean;
};

export type TodoFolder = {
  id: string;
  name: string;
  todos: TodoItem[];
};

export type MainTodo = {
  id: string;
  title: string;
  folders: TodoFolder[];
};
