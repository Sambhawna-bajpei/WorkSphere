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
         <div className="glass-card p-10 rounded-2xl border border-white/5 shadow-xl">
        <form onSubmit={submitHandler}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-slate-400 ml-1 uppercase tracking-wider">Task Title</h3>
              <input 
              value={taskTitle}
              onChange={(e)=>setTaskTitle(e.target.value)} 
              className="bg-slate-900/50 border border-slate-700 py-3.5 px-5 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-smooth placeholder:text-slate-600" type="text" placeholder="e.g. Design System Update" 
              />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-slate-400 ml-1 uppercase tracking-wider">Date</h3>
              <input 
              value={taskDate}
              onChange={(e)=>setTaskDate(e.target.value)} 
              className="bg-slate-900/50 border border-slate-700 py-3.5 px-5 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-smooth text-slate-300" type="date" 
              />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-slate-400 ml-1 uppercase tracking-wider">Assign to</h3>
              <input 
              value={asignTo}
              onChange={(e)=>setAsignTo(e.target.value)} 
              className="bg-slate-900/50 border border-slate-700 py-3.5 px-5 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-smooth placeholder:text-slate-600" type="text" placeholder="Employee Name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-slate-400 ml-1 uppercase tracking-wider">Category</h3>
              <input 
              value={category}
              onChange={(e)=>setCategory(e.target.value)} 
              className="bg-slate-900/50 border border-slate-700 py-3.5 px-5 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-smooth placeholder:text-slate-600" type="text" placeholder="e.g. Development, Design" 
              />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2 h-full">
              <h3 className="text-sm font-semibold text-slate-400 ml-1 uppercase tracking-wider">Description</h3>
              <textarea 
              value={taskDescription}
              onChange={(e)=>setTaskDescription(e.target.value)} 
              className="bg-slate-900/50 border border-slate-700 py-4 px-5 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-smooth placeholder:text-slate-600 resize-none flex-grow" placeholder="Detailed task description..." rows="8"></textarea>
            </div>
            <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-smooth shadow-lg shadow-blue-500/20 active:scale-[0.98] mt-auto">
              Create New Task
            </button>
          </div>
        </form>
      </div>
    )
}

export default CreateTask