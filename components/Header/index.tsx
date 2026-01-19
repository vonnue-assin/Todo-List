import Image from 'next/image';

import TodoListImage from '@/assets/images/task-list.png';

import './styles.css';

export default function Header() {
  return (
    <>
      <div className="todo-card">
        <Image src={TodoListImage} alt="todoList" width={60} height={60} />
        <h1 className='todo-app'>Todo App</h1>
      </div>
    </>
  );
}
