import { MainTodo } from '@/types/todos';

export const SeedMainTodo: MainTodo = {
  id: 'main-1',
  title: 'Personal',
  folders: [
    {
      id: 'folder-1',
      name: 'Personal',
      todos: [
        {
          id: 'todo-1',
          title: 'Morning Workout',
          description: 'Run 5km',
          label: 'Health',
          inProgress: false,
          date: Date.now(),
          completed: true,
        },
        {
          id: 'todo-2',
          title: 'Read Book',
          description: 'Read 20 pages of a novel',
          label: 'Education',
          inProgress: true,
          date: Date.now(),
          completed: false,
        },
      ],
    },
    {
      id: 'folder-2',
      name: 'Work',
      todos: [
        {
          id: 'todo-3',
          title: 'Finish CRED UI',
          description: 'Sidebar and nested todos',
          label: 'Project',
          inProgress: true,
          date: Date.now(),
          completed: false,
        },
      ],
    },
  ],
};
