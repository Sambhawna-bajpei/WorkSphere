import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const NewTask = ({data, employeeName}) => {
  const { userData, setUserData } = useContext(AuthContext);

  const handleAcceptTask = () => {
    const updatedEmployees = userData.employees.map((emp) => {
      if (emp.firstName === employeeName) {
        const updatedTasks = emp.tasks.map((t) => {
          if (t.taskTitle === data.taskTitle) {
            return { ...t, newTask: false, active: true };
          }
          return t;
        });
        return {
          ...emp,
          tasks: updatedTasks,
          taskNumber: {
            ...emp.taskNumber,
            newTask: emp.taskNumber.newTask - 1,
            active: emp.taskNumber.active + 1
          }
        };
      }
      return emp;
    });

    setUserData({ ...userData, employees: updatedEmployees });
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));
  };

  return (
    <div className='shrink-0 h-full w-[350px] glass-card rounded-2xl p-6 border-l-4 border-blue-500 shadow-xl hover:translate-y-[-4px] transition-smooth flex flex-col justify-between group'>
                <div>
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-blue-500/10 text-blue-400 text-xs font-bold px-3 py-1 rounded-full border border-blue-500/20 uppercase tracking-wider'>{data.category}</h3>
                        <h4 className='text-slate-400 text-sm font-medium'>{data.taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-bold text-slate-100 group-hover:text-white transition-smooth'>{data.taskTitle}</h2>
                    <p className='text-slate-400 text-sm mt-3 leading-relaxed'>{data.taskDescription}</p>
                </div>
                <div className='mt-8'>
                    <button 
                        onClick={handleAcceptTask}
                        className='w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl text-sm transition-smooth shadow-lg shadow-blue-500/20 active:scale-95'
                    >
                        Accept Task
                    </button>
                </div>
    </div>
  );
}

export default NewTask;
