import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid2';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import IconButton from '@mui/material/IconButton';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import CheckIcon from '@mui/icons-material/Check';
import { tasksContext } from '../Context/TasksContext.js';
import { useContext,useState} from 'react';
import '../App.css'
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

export default function Todo({task}){
  const {data , setData} = useContext(tasksContext);
  const [openDeleteButton, setOpenDeleteButton] = useState(false);
  const [openEditButton, setOpenEditButton] = useState(false);
  const [edit,setEdit] = useState({title:task.title , description:task.description});


  const handleClickOpenDeleteButton = () => {
    setOpenDeleteButton(true);
  };
  const handleDeleteClose = () => {
    setOpenDeleteButton(false);
  };
   const handleClickOpenEditButton = (title,description) => {
    setEdit({title,description});
    setOpenEditButton(true);
  };
  const handleEditClose = () => {
    setOpenEditButton(false);
  };
   function handleCompleted(){
    const dataUpdated = data.map((d)=> {
        if(d.id === task.id ) d.isRead = !d.isRead;
        return d;
       })
      setData(dataUpdated);
      localStorage.setItem("data",JSON.stringify(dataUpdated));
    }

    function handleDelete(){
      const dataUpdated= data.filter((d)=> d.id !== task.id)
      setData(dataUpdated);
      localStorage.setItem("data",JSON.stringify(dataUpdated));
      setOpenDeleteButton(false);
    }
    
    function handleEdit(){
      const dataUpdated = data.map((d)=> {
        if(d.id === task.id ){
          d.title = edit.title;
          d.description = edit.description;
        }
        return d;
       })
      setData(dataUpdated);
      localStorage.setItem("data",JSON.stringify(dataUpdated));
      setOpenEditButton(false);
    }

    return (
      <>
        <Card key={task.id} className='todoItem' sx={{ minWidth: 275 ,marginTop:'20px',background:'#3f51b5'}}>
        <CardContent>
          <Grid container spacing={2} direction="row">
            <Grid size={7} sx={{ color:'white'}}>
              <Typography variant='h4' style={{textAlign:'left',marginLeft:'10px'}} >
                {task.title}
              </Typography>
              <Typography  style={{textAlign:'left',marginLeft:'10px'}}>{task.description}</Typography>
            </Grid>
            <Grid size={5} sx={{display:'flex' , justifyContent:'right' , alignItems:'center'}}>
              <IconButton className='iconButton' aria-label="read" variant='outlined' color='success' 
              style={{backgroundColor:task.isRead?'#43a047':'#ffebee',marginRight:'15px'}}
              onClick={handleCompleted} >
                 <CheckIcon />
               </IconButton>
                <IconButton className='iconButton' aria-label="edite" variant='outlined' color='secondary' 
                style={{backgroundColor:'#ffebee',marginRight:'15px'}}
                 onClick={()=>handleClickOpenEditButton(task.title,task.description)} >
                 <ModeEditOutlineOutlinedIcon />
               </IconButton>
               <IconButton className='iconButton' aria-label="delete" variant='outlined' color='error' 
               style={{backgroundColor:'#ffebee',marginRight:'15px'}} onClick={handleClickOpenDeleteButton} >
                 <DeleteOutlinedIcon />
               </IconButton>
            </Grid>
        </Grid>
        {/* pop up alert for delete opject */}
        <Dialog
        open={openDeleteButton}
        onClose={handleDeleteClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {`Are you sure delete ${task.title}?`}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
           Can not recover this again!!
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose}>Cancle</Button>
          <Button onClick={handleDelete} autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      {/*======= pop up alert for delete opject ======= */}
      {/* pop up alert for delete opject  */}

       <Dialog
        open={openEditButton}
        onClose={handleEditClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {'Edit Task'}
        </DialogTitle>
        <DialogContent >
          <TextField style={{marginBottom:'10px'}} value={edit.title} 
           variant="standard" fullWidth label="Title"
          onChange={(event) => setEdit({...edit,title:event.target.value})}/>
          <TextField style={{marginTop:'30px'}} margin="dense" value={edit.description} 
          fullWidth variant="standard" label="Details"
           onChange={(event) => setEdit({...edit,description:event.target.value})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose}>Cancle</Button>
          <Button onClick={handleEdit} autoFocus>
            Edit
          </Button>
        </DialogActions>
      </Dialog>

      {/* pop up alert for delete opject  */}
       </CardContent>
    </Card> 
      </>
    );
}