import './App.css';
import TodoList from './Components/TodoList.js'
import { tasksContext } from './Context/TasksContext.js';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';


 const tasks = [{id:uuidv4(),title:'reactJs Course',description:'I have to finnshed this courese fast',isRead:false},
  {id:uuidv4(),title:'reactJs Course',description:'I have to finnshed this courese fast',isRead:true},
  {id:uuidv4(),title:'reactJs Course',description:'I have to finnshed this courese fast',isRead:true},
  {id:uuidv4(),title:'reactJs Course',description:'I have to finnshed this courese fast',isRead:false}
];

function App() {
  const [data , setData] = useState(tasks);
  return (
    <div style={{display:'flex',
    alignItems:'center',
    justifyContent:'center',
    background:'#607d8b',
    textAlign:'center',
    height:'100vh'
    }}>
      <tasksContext.Provider value={{data,setData}} > 
        <TodoList/>
      </tasksContext.Provider>
    </div>
  );
}

export default App;
