import React, { useState } from 'react';
import './App.css'

function App() {

  let [toDos,setToDos] = useState();

  return (
    <>
      <div className='w-screen h-screen flex flex-col '>
        <Input elem = {elem}/>
        <ToDoList />
      </div>

    </>
  )
}


export default App;
