import { useEffect, useState } from 'react';
import '../styles/addtaskform.css';
import { useNavigate, useParams } from 'react-router-dom';

export default function UpdateTaskForm() {

    const [taskData,setTaskData]=useState();
    const navigate=useNavigate();
    const {id}=useParams();

    useEffect(()=>{
        getTask(id);
    },[]);

    const getTask=async (id)=>{
            let task=await fetch("http://localhost:3200/update/"+id,{
                credentials:'include'
            });
            task=await task.json();
            if(task.status){
                setTaskData(task.result);
            }
    }

   const handleUpdateTask=async()=>{
         let updateitem=await fetch("http://localhost:3200/update",{
            credentials:'include',
            method:"PUT",
            body:JSON.stringify(taskData),
            headers:{
                'Content-Type':'application/json',
            },

         })
         updateitem=await updateitem.json();
         if(updateitem.status){
            navigate("/");
         }
   }
    return (
        <div className="form-wrapper">
    <div className="container">
        <h1 className="heading">Update Task</h1>

        
            <label htmlFor="title">Title</label>
            <input

            onChange={(event)=>setTaskData({...taskData,title:event.target.value})}
            value={taskData?.title}
                id="title"
                type="text"
                name="title"
                placeholder="Enter Your Title"
            />

            <label htmlFor="description">Description</label>
            <textarea
            onChange={(event)=>setTaskData({...taskData,description:event.target.value})}
  value={taskData?.description}
                id="description"
                name="description"
                placeholder="Enter Your Description"
            ></textarea>

            <button onClick={handleUpdateTask} type="submit" className="button">
                Update Task
            </button>
       
    </div>
</div>
    );
}