import React from "react";

const AllTask = (props) => {
    const authData = props.authData;
    
    return(
        <div className="glass-card p-8 rounded-2xl border border-white/5 shadow-xl mt-5">
            <div className="bg-slate-800/50 mb-4 py-4 px-6 flex justify-between rounded-xl border border-white/5">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 w-1/5">Employee</h2>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 w-1/5 text-center">New</h3>
                <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 w-1/5 text-center">Active</h5>
                <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 w-1/5 text-center">Completed</h5>
                <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 w-1/5 text-center">Failed</h5>
            </div>
            <div className="flex flex-col gap-3">
                {authData.employees.map(function(elem,idx){
                    return (
                        <div key={idx} className="bg-slate-900/40 hover:bg-slate-800/60 mb-0 py-4 px-6 flex justify-between rounded-xl border border-white/5 transition-smooth group">
                            <h2 className="text-lg font-semibold text-slate-200 w-1/5 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-xs border border-blue-500/20">
                                    {elem.firstName.charAt(0)}
                                </div>
                                {elem.firstName}
                            </h2>
                            <div className="w-1/5 flex justify-center items-center">
                                <span className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm font-bold border border-blue-500/20 min-w-8 text-center">{elem.taskNumber.newTask}</span>
                            </div>
                            <div className="w-1/5 flex justify-center items-center">
                                <span className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full text-sm font-bold border border-indigo-500/20 min-w-8 text-center">{elem.taskNumber.active}</span>
                            </div>
                            <div className="w-1/5 flex justify-center items-center">
                                <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-sm font-bold border border-emerald-500/20 min-w-8 text-center">{elem.taskNumber.completed}</span>
                            </div>
                            <div className="w-1/5 flex justify-center items-center">
                                <span className="bg-rose-500/10 text-rose-400 px-3 py-1 rounded-full text-sm font-bold border border-rose-500/20 min-w-8 text-center">{elem.taskNumber.failed}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default AllTask