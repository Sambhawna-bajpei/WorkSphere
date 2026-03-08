import React from 'react';

const CompleteTask = ({data}) => {
  return (
    <div className='shrink-0 h-full w-84 bg-emerald-400 rounded-xl px-6 py-5'>
                <div className='flex justify-between items-center'>
                    <h1 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h1>
                    <h4>{data.taskDate}</h4>
                </div>
                <h2 className='mt-5 text-2xl font-semibold '>{data.taskTitle}</h2>
                <p className='text-sm mt-2'>{data.taskDescription}</p>
                <div className='mt-2'>
                    <button className='w-full'>Completed</button>
                </div>
            </div>
  );
}

export default CompleteTask;
