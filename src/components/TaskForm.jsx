import { useState } from "react"

export default function TaskForm({addTask}) {
    const [task, setTask] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [category, setCategory] = useState('General');

    const handlesubmit = (e) => {
        e.preventDefault();
        addTask({text: task, priority, category, completed: false});

        //reset
        setTask(' ');
        setPriority("Medium");
        setCategory("General");
    }

    return (
           <form onSubmit={handlesubmit} className="task-form">
            <div id="inp">
                <input type="text" placeholder="Enter the Task" 
                value ={task}
                onChange={(e) => setTask(e.target.value)}/>
                <button type="submit">Add Task</button>
            </div>

           <div id="btns">
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
            </select>
           </div>
           
           </form>

    )
}