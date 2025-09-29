
import { nanoid } from 'nanoid';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const Create = (props) => {
  const todos = props.todos;
  const settodos = props.settodos;

const {
  register, 
  handleSubmit, 
  reset,
  formState: {errors},
} = useForm();

  const submitHandler = (data) => {
   data.isCompleted = false;
   data.id = nanoid();

   const copytodos = [...todos];
    copytodos.push(data);
    settodos(copytodos);

    toast.success("todo created!")

    reset();

  };

console.log(errors)

  return (
    <div className=' w-[70%] p-10 '>
      <h1 className='mt-10 text-5xl font-thin'>Set <span className='text-blue-500'> reminder</span> for <br /> tasks.</h1>
      <form onSubmit={handleSubmit(submitHandler)}>
        <input
        {...register("title",{
          required: "title cannot be empty",
        })}


        className='border-b w-full text-2xl font-thin outline-0'
          type="text"
          placeholder="title"
        />

        <small className='font-thin text-red-400'> {errors?.title?.message} </small>

        <br />
        <br />
        <button className='border rounded mt-5 text-xl py-2 px-10'>Create Todo</button>
      </form>
    </div>
  );
}

export default Create
