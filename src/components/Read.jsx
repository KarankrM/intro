import React, { Fragment } from 'react'
import { toast } from 'react-toastify';
// import  './Read.css';

const Read = (props) => {

  const todos = props.todos;
  const settodos = props.settodos; // settodos is not used, so remove it

 const DeleteHandler = (id) => {
  const filteredTodos = todos.filter((todo) => todo.id !== id);
  settodos(filteredTodos);

  toast.error("todo deleted!")

 }

  const rendertodos = todos.map((todo) => {
    return <li 
    // style={{ color: todo.isCompleted ? "green" : 'tomato'  }}
    key={todo.id}
    className='mb-4 flex justify-between items-center  p-4 bg-gray-900 rounded'
    >
    <span className='text-xl font-thin'>   {todo.title}   </span>
      <button 
      className='font-thin tet-red-500' 
      onClick= {() => DeleteHandler(todo.id)}
      >
        Delete
        </button>
    </li>

  });

  return (
    <div className='w-[30%] p-10  '>
      <h1 className="mt-10 text-5xl font-thin"><span className='text-yellow-500'>Pending</span> Todos</h1>
      <ol>{rendertodos}</ol>
    </div>
  );
}

export default Read
