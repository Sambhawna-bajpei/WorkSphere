import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const AcceptTask = ({data, employeeName}) => {
  const { userData, setUserData } = useContext(AuthContext);

  const updateTaskStatus = (status) => {
    const updatedEmployees = userData.employees.map((emp) => {
      if (emp.firstName === employeeName) {
        const updatedTasks = emp.tasks.map((t) => {
          if (t.taskTitle === data.taskTitle) {
            if (status === 'completed') {
              return { ...t, active: false, completed: true };
            } else if (status === 'failed') {
              return { ...t, active: false, failed: true };
            }
          }
          return t;
        });

        const activeChange = -1;
        const statusChange = 1;

        return {
          ...emp,
          tasks: updatedTasks,
          taskNumber: {
            ...emp.taskNumber,
            active: emp.taskNumber.active + activeChange,
            [status]: emp.taskNumber[status] + statusChange
          }
        };
      }
      return emp;
    });

    setUserData({ ...userData, employees: updatedEmployees });
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));
  };

  return (
     <div className='shrink-0 h-full w-[350px] glass-card rounded-2xl p-6 border-l-4 border-indigo-500 shadow-xl hover:translate-y-[-4px] transition-smooth flex flex-col justify-between group'>
                <div>
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-indigo-500/10 text-indigo-400 text-xs font-bold px-3 py-1 rounded-full border border-indigo-500/20 uppercase tracking-wider'>{data.category}</h3>
                        <h4 className='text-slate-400 text-sm font-medium'>{data.taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-bold text-slate-100 group-hover:text-white transition-smooth'>{data.taskTitle}</h2>
                    <p className='text-slate-400 text-sm mt-3 leading-relaxed'>{data.taskDescription}</p>
                </div>
                <div className='flex gap-4 mt-8'>
                    <button 
                        onClick={() => updateTaskStatus('completed')}
                        className='flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-sm transition-smooth shadow-lg shadow-emerald-500/20 active:scale-95'
                    >
                        Complete
                    </button>
                    <button 
                        onClick={() => updateTaskStatus('failed')}
                        className='flex-1 bg-transparent hover:bg-rose-500/10 text-rose-500 font-bold py-2.5 rounded-xl text-sm transition-smooth border border-rose-500/20 hover:border-rose-500/40 active:scale-95'
                    >
                        Mark Failed
                    </button>
                </div>
            </div>
  );
}

export default AcceptTask;
