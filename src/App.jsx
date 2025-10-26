import { useEffect, useState } from "react"
import classes from './styles.module.css';
import TodoItem from "./components/todo-item";
import TodoDetails from "./components/todo-details";
import { Skeleton } from "@mui/material";

function App() {

  const [todoList,setTodoList] = useState([]);
  const[loading,setLoading]= useState(false);
  const[errorMsg,setErrorMsg]=useState(null)
  const[todoDetails,setTodoDetails]=useState(null)
  const[openDialog,setopenDialog]=useState(false)
  async function fetchListofTodo(){
    try {
      setLoading(true);
      const apiResponse = await fetch('https://dummyjson.com/todos');
      const result = await apiResponse.json();

      if(result?.todos && result?.todos.length>0){
        setTodoList(result?.todos);
        setLoading(false);
        setErrorMsg('');
      }else{
        setTodoList([]);
        setLoading(false)
        setErrorMsg('')
      }
      console.log(result);
    } catch (error) {
      console.log(error);
      setErrorMsg('some error occured');
    }
  }
  async function fetchDetailsofcurrentTodo(getcurrentTodoId){
   try {
    console.log(getcurrentTodoId);
    const apiResponse=await fetch(`https://dummyjson.com/todos/${getcurrentTodoId}`)
    const details= await apiResponse.json();
    console.log(details);
    if(details){
      setTodoDetails(details);
      setopenDialog(true);
    }else{
      setTodoDetails(null);
      setopenDialog(false);
    }
    
   } catch (error) {
      console.log(error);
      
   }
  }

  useEffect(()=>{
    fetchListofTodo()
  },[])
  if(loading) return <Skeleton variant="rectangular" width={650} height={650}/>
  return (
    <div className={classes.mainwrapper}>
      <h1 className={classes.headerTitle}>Simple Todo App Using Material UI</h1>
      <div className={classes.todoListwrapper}>
      {
        todoList && todoList.length>0 ? todoList.map(todoItem=> <TodoItem fetchDetailsofcurrentTodo={fetchDetailsofcurrentTodo}   todo={todoItem}/>): null
      }
      </div>
      <TodoDetails setTodoDetails={setTodoDetails} setopenDialog={setopenDialog} openDialog={openDialog} todoDetails={todoDetails}/>
    </div>
  )
}

export default App
