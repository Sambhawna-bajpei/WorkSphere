import React from "react";
import { useState } from "react";


const CreateTask = ({ refreshData, setUserData, authData }) => {

  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskDate, setTaskDate] = useState('');
  const [asignTo, setAsignTo] = useState('');
  const [category, setCategory] = useState('');

  const [task, setTask] = useState({});
  const submitHandler = (e) =>{
      e.preventDefault()

      const newTask = {taskTitle,taskDescription,taskDate,category,active:false,newTask:true,failed:false,completed:false};
      setTask(newTask);

      const data = JSON.parse(localStorage.getItem('employees'));
      data.forEach(function(elem){
        if(asignTo.toLowerCase() === elem.firstName.toLowerCase()){
          elem.tasks.push(newTask);
          elem.taskNumber.newTask += 1;

          console.log(elem);
          
        }
        
      })

      localStorage.setItem('employees',JSON.stringify(data))
      
      if (setUserData) setUserData({ employees: data, admin: authData.admin });
      if (refreshData) refreshData();
      
      setTaskTitle('');
      setTaskDescription('');
      setTaskDate('');
      setAsignTo('');
      setCategory('');  
  } 
    return (
         <div className="p-5 bg-[#1c1c1c] mt-7 rounded">
        <form onSubmit={(e)=>{
          submitHandler(e)
        }}
          className="flex flex-wrap w-full items-center justify-between">
          <div className="w-1/2">
            <div>
              <h3 className="text-sm text-grey-300 mb-0.5">Date</h3>
              <input 
              value={taskDate}
              onChange={(e)=>{
                setTaskDate(e.target.value)
              }} 
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-500 mb-4" type="date" 
              />
            </div>
            <div>
              <h3 className="text-sm text-grey-300 mb-0.5">Assign to</h3>
              <input 
              value={asignTo}
              onChange={(e)=>{
                setAsignTo(e.target.value)
              }} 
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-500 mb-4" type="text" placeholder="Employee Name"
              />
            </div>
            <div>
              <h3 className="text-sm text-grey-300 mb-0.5">Category</h3>
              <input 
              value={category}
              onChange={(e)=>{
                setCategory(e.target.value)
              }} 
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-500 mb-4" type="text" placeholder="design,dev etc." 
              />
            </div>
            <div>
            <h3 className="text-sm text-grey-300 mb-0.5">Task Title</h3>
            <input 
            value={taskTitle}
            onChange={(e)=>{
              setTaskTitle(e.target.value)
            }} 
            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border border-gray-500 mb-4" type="text" placeholder="Make a UI Design" 
            />
          </div>
          </div>
          <div className="w-2/5 flex flex-col items-start">
            <h3 className="text-sm text-grey-300 mb-0.5">Description</h3>
            <textarea 
            value={taskDescription}
            onChange={(e)=>{
              setTaskDescription(e.target.value)
            }} 
            className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-500" name="" id="" cols="30" rows="10"></textarea>
             <button className="bg-emerald-500 hover:bg-emerald-700 px-5 py-3 rounded-md text-sm mt-4 w-full cursor-pointer" >Create Task</button>
          </div>
         
        </form>
      </div>
    )
}

export default CreateTask