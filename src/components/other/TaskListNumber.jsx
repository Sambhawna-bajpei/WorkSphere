import React from "react";

const TaskListNumber = ({data = { taskNumber: {} }}) => {
    const numbers = data.taskNumber || {};
    return (
        <div className="flex mt-10 justify-between gap-5 screen">
            <div className="w-[45%] bg-red-400 rounded-xl py-6 px-9"> 
                <h2 className="text-3xl font-semibold">{numbers.newTask || 0}</h2>
                <h3 className="text-xl font-medium">New Task</h3>
            </div>
            <div className="w-[45%] bg-blue-400 rounded-xl py-6 px-9"> 
                <h2 className="text-3xl font-semibold">{numbers.active || 0}</h2>
                <h3 className="text-xl font-medium">Active Task</h3>
            </div>
            <div className="w-[45%] bg-emerald-400 rounded-xl py-6 px-9"> 
                <h2 className="text-3xl font-semibold">{numbers.completed || 0}</h2>
                <h3 className="text-xl font-medium">Completed Task</h3>
            </div>
            <div className="w-[45%] bg-yellow-400 rounded-xl py-6 px-9"> 
                <h2 className="text-3xl font-semibold">{numbers.failed || 0}</h2>
                <h3 className="text-xl font-medium">Failed Task</h3>
            </div>
            
        </div>

    )
}

export default TaskListNumber