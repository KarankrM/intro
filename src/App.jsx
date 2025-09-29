import React, { use, useState } from 'react'
import Create from './components/Create';
import Read from './components/Read';

const App = () => {

  const [todos, settodos] = useState([
  
    {id:1, title:  "kam kar le bhai" , isCompleted: false  }
  ]);


  return (
    <div className='w-screen h-screen bg-gray-700 flex p-10'>
     <Create todos={todos} settodos={settodos} />  
     <Read todos={todos} settodos={settodos} />  
    </div>
  )
}

export default App
