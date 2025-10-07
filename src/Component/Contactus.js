import { useState } from "react";

function Contactus (){

    const [tasks,setTasks] = useState([
        { name: "Task 1", status: "done"},
        { name: "Task 2", status: "not done"},
        { name: "Task 3", status: "done"}
    ]);

    //toggle status 
    
    const toggleStatus =(index) =>{
        const updatedTasks = tasks.map((task ,i) => {
            if(i===index){
                return{
                    ...task,
                    status:task.status === "done" ? "not done" : "done"
                };
            }

           return task ;
        });
         setTasks(updatedTasks);
    };
    return (
        <div>
            <h2>Employee Task List </h2>
            <ul>
                {tasks.map((task,index) =>(
                    <li key={index}>
                        <strong>{task.name}</strong> - <em>{task.status}</em>
                        <button onClick={()=> toggleStatus(index)} style={{marginLeft:'10px'}}>
                            Toggle Status
                        </button>
                    </li>
                ))}    
            </ul>
        </div>
    );
}

export default Contactus ;