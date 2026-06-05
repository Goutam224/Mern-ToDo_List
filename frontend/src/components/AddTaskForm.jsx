import { useState } from 'react';
import '../styles/addtaskform.css';
import { useNavigate } from 'react-router-dom';

export default function AddTaskForm() {

    const [taskData,setTaskData]=useState();
    const navigate=useNavigate();
    const handleAddTask=async ()=>{
        console.log(taskData);
        let result=await fetch('http://localhost:3200/addtask',{
            method:'POST',
            credentials:'include',
            body:JSON.stringify(taskData),
            headers:{
                 'Content-Type':'application/json'
            },
        })
      result= await result.json();
      if(result){
        navigate("/");
        console.log("Task Added Successfully");
      }else{
        console.log("Something went wrong");
      }
    }
    return (
        <div className="form-wrapper">
    <div className="container">
        <h1 className="heading">Add Task</h1>

        
            <label htmlFor="title">Title</label>
            <input

            onChange={(event)=>setTaskData({...taskData,title:event.target.value})}
                id="title"
                type="text"
                name="title"
                placeholder="Enter Your Title"
            />

            <label htmlFor="description">Description</label>
            <textarea
            onChange={(event)=>setTaskData({...taskData,description:event.target.value})}

                id="description"
                name="description"
                placeholder="Enter Your Description"
            ></textarea>

            <button onClick={handleAddTask} type="submit" className="button">
                Add New Task
            </button>
       
    </div>
</div>
    );
}