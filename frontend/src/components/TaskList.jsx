import { useState, useEffect } from "react";
import "../styles/tasklist.css";
import { Link } from "react-router-dom";
export default function TaskList() {
  const [taskList, setTaskList] = useState([]);

  const [selectedTask,setSelectedTask]=useState([]);
  useEffect(() => {
    getListData();
  }, []);

  const getListData = async () => {
    let List = await fetch("http://localhost:3200/gettasks",
    {credentials:'include'});
    List = await List.json();

    if (List.status) {
      setTaskList(List.result);
    }
  };

  const handleDeleteTask = async (id) => {
    let data = await fetch("http://localhost:3200/delete/" + id, {
      credentials:'include',
      method: "Delete",
    });
    data = await data.json();
    if (data.status) {
      getListData();
      console.log("item Deleted");
    }
  };

  const handleDeleteMultiple = async () => {

  let data = await fetch(
    "http://localhost:3200/delete-multiple",
    {
      method: "DELETE",
      credentials:'include',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ids: selectedTask,
      }),
    }
  );

  data = await data.json();

  if (data.status) {
    getListData();
    setSelectedTask([]);
    console.log("Tasks Deleted");
  }
};

  const SelectAll=()=>{
    console.log(event.target.checked);
    if(event.target.checked){
        let items=taskList.map((item)=>item._id);
        setSelectedTask(items);
    }else{
        setSelectedTask([]);
    }
  }

const SelectSingleItem = (id) => {
  if (selectedTask.includes(id)) {
    let items = selectedTask.filter((item) => item !== id);
    setSelectedTask(items);
  } else {
    setSelectedTask([...selectedTask, id]);
  }
};
  return (
    <div className="task-container">
      <h1 className="task-heading">Task List</h1>

    <button  onClick={handleDeleteMultiple} className="delete-btn all">Delete</button>
      <table className="task-table">
        <thead>
          <tr>
<th className="checkbox-header" onClick={SelectAll}>
    <input type="checkbox" />
    
</th>
            <th>S.No.</th>
            <th>Title</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {taskList &&
            taskList.map((item, index) => (
              <tr key={item._id}>
<td>
  <input onChange={()=>SelectSingleItem(item._id)} checked={selectedTask.includes(item._id)} type="checkbox" />
</td>

                <td>{index + 1}</td>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td className="action-buttons">
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteTask(item._id)}
                  >
                    Delete
                  </button>
                  <Link to={"update/"+item._id} className="update-btn">
                    Update
                  </Link>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
