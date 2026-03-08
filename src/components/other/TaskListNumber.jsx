import React from "react";

const TaskListNumber = ({data = { taskNumber: {} }}) => {
    const numbers = data.taskNumber || {};
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-10">
            <div className="glass-card rounded-2xl p-8 border-l-4 border-blue-500 shadow-lg hover:translate-y-[-4px] transition-smooth"> 
                <h2 className="text-4xl font-bold bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">{numbers.newTask || 0}</h2>
                <h3 className="text-slate-400 font-medium mt-1">New Tasks</h3>
            </div>
            <div className="glass-card rounded-2xl p-8 border-l-4 border-indigo-500 shadow-lg hover:translate-y-[-4px] transition-smooth"> 
                <h2 className="text-4xl font-bold bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">{numbers.active || 0}</h2>
                <h3 className="text-slate-400 font-medium mt-1">Active Tasks</h3>
            </div>
            <div className="glass-card rounded-2xl p-8 border-l-4 border-emerald-500 shadow-lg hover:translate-y-[-4px] transition-smooth"> 
                <h2 className="text-4xl font-bold bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">{numbers.completed || 0}</h2>
                <h3 className="text-slate-400 font-medium mt-1">Completed</h3>
            </div>
            <div className="glass-card rounded-2xl p-8 border-l-4 border-rose-500 shadow-lg hover:translate-y-[-4px] transition-smooth"> 
                <h2 className="text-4xl font-bold bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">{numbers.failed || 0}</h2>
                <h3 className="text-slate-400 font-medium mt-1">Failed Tasks</h3>
            </div>
        </div>
    )
}

export default TaskListNumber