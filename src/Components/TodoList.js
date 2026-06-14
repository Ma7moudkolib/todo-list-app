import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Todo from './Todo.js'
import Grid from '@mui/material/Grid2';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useState,useMemo } from 'react';
import { tasksContext } from '../Context/TasksContext.js';
import { useContext,useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';


     
export default function TodoList(){
    const {data , setData} = useContext(tasksContext);
    const [title , setTitle] = useState("");
    const [active , setActive] = useState('All');
    
     useEffect(()=>{
      const storageData = JSON.parse(localStorage.getItem("data"))?? [];
      setData(storageData);
    },[]);

    function handleAddClick(){
       const updateData = [...data,{id:uuidv4(),title:title,description:'',isRead:false}];
       setData(updateData);
       localStorage.setItem("data",JSON.stringify(updateData));
       setTitle("");

    }
    let todos = data;
    
    const complatedTasks = useMemo(()=> {return data.filter((t) => {return t.isRead;})},[data]);
    const notComplatedTasks = useMemo(()=> {return data.filter((t) => {return !t.isRead;})},[data]);

    if(active === 'Finshed') todos = complatedTasks;
    else if (active === 'Not-Finshed') todos = notComplatedTasks;

    let showTodos = todos.map((todo) => {
        
       return <Todo key={todo.id} task={todo} />
    });


    return (
        <Container maxWidth='lg'>
        <Card sx={{minWidth:275,maxHeight:'80vh',overflow:'scroll'}} >
            <CardContent>
        {/* Herder */}
            <h1>MY TASKS</h1>
                <Divider />
            {/* Buttons */}
            <ToggleButtonGroup
                color="primary"
                value={active}
                exclusive
                aria-label="Platform"
                onChange={(event)=> setActive(event.target.value)}
                >
                    <ToggleButton value="All">All</ToggleButton>
                    <ToggleButton value="Finshed"  >Finshed</ToggleButton>
                    <ToggleButton value="Not-Finshed">Not-Finshed</ToggleButton>
                </ToggleButtonGroup>

                {showTodos}
                
        {/* INPUT + ADD BUTTON  */}

        <Grid container spacing={2} direction="row" style={{marginTop:'20px'}} >
            <Grid size={8} display={'flex'} justifyContent='space-around' alignItems='center' >
                <TextField id="outlined-basic" 
                label="Content" variant="outlined"
                 style={{width:'100%'}} 
                 value={title}
                 onChange={(e)=> setTitle(e.target.value)}/>
            </Grid>
             <Grid size={4} display={'flex'} justifyContent='space-around' alignItems='center' >
               <Button variant='contained'
                style={{width:'100%' , height:'100%'}}
                onClick={handleAddClick} disabled={title === ''}>
                    add
               </Button>
            </Grid>
        </Grid>
        {/*===INPUT + ADD BUTTON === */}
        </CardContent>
    </Card>
    </Container>
  );
}