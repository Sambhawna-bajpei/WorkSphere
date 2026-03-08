import React from 'react';

const FailedTask = ({data}) => {
  return (
    <div className='shrink-0 h-full w-[350px] glass-card rounded-2xl p-6 border-l-4 border-rose-500 shadow-xl hover:translate-y-[-4px] transition-smooth flex flex-col justify-between group'>
                <div>
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-rose-500/10 text-rose-400 text-xs font-bold px-3 py-1 rounded-full border border-rose-500/20 uppercase tracking-wider'>{data.category}</h3>
                        <h4 className='text-slate-400 text-sm font-medium'>{data.taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-bold text-slate-100 group-hover:text-white transition-smooth'>{data.taskTitle}</h2>
                    <p className='text-slate-400 text-sm mt-3 leading-relaxed'>{data.taskDescription}</p>
                </div>
                <div className='mt-8'>
                    <button className='w-full bg-rose-500/10 text-rose-500 font-bold py-2.5 rounded-xl text-sm border border-rose-500/20 cursor-default'>
                        Task Failed
                    </button>
                </div>
    </div>
  );
}

export default FailedTask;
