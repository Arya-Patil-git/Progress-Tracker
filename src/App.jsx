import ProgressTracker from "./components/ProgressTracker";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import './style.css'
import { useEffect, useState } from 'react';
 
export default function App() {
  const [tasks, settasks] = useState([]);
 
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  });
 
  const addTask = (task) => {
    settasks([...tasks, task])
  }

  const updateTask = (updatedTask, index) => {
    const newTask = [...tasks];
     newTask[index] = updatedTask;
      settasks(newTask);
  }

  const deleteTask = (index) => {
    settasks(tasks.filter((_,i) => i != index))
  }

  const clearTasks = () => {
    settasks([]);
  } 
  
  return (
    <div className="App">
      <header>
      <h1 className="title">Task Buddy</h1>
      <p className="tagline">Your friendly task manager.</p>
      </header>
      <TaskForm addTask={addTask}/>
      <TaskList tasks = {tasks} 
      updateTask = {updateTask} 
      deleteTask = {deleteTask}/>
      <ProgressTracker tasks={tasks}/>

      {tasks.length>0 && (<button onClick={clearTasks} className="clear-btn">Clear all Tasks</button>)}
    </div>
  )
}