import React from 'react'
import { useState } from 'react';

const Login = ({handleLogin}) => {

    const[email, setEmail] =  useState('')
    const[password, setPassword] = useState('')
    const submitHandler = (e) => {
        e.preventDefault();
        handleLogin(email,password)
        setEmail('')
        setPassword('')
    }

    return(
        <div className='flex h-screen w-screen items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]'>
            <div className='glass-card text-white rounded-2xl p-12 w-full max-w-md shadow-2xl border border-white/10'>
                <div className='flex flex-col items-center mb-10'>
                    <div className='w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20'>
                        <span className='text-3xl'>🏢</span>
                    </div>
                    <h2 className='text-3xl font-bold tracking-tight'>Welcome Back</h2>
                    <p className='text-slate-400 mt-2'>Login to manage your tasks</p>
                </div>
                <form 
                onSubmit={submitHandler}
                className='flex flex-col gap-6'>
                    <div className='flex flex-col gap-2'>
                        <label className='text-sm font-medium text-slate-300 ml-1'>Email Address</label>
                        <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required 
                        className ="bg-slate-900/50 border border-slate-700 py-3 px-5 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-smooth placeholder:text-slate-600 font-medium" 
                        type="email" 
                        placeholder='name@company.com' />
                    </div>
                    <div className='flex flex-col gap-2'>
                        <label className='text-sm font-medium text-slate-300 ml-1'>Password</label>
                        <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required 
                        className ="bg-slate-900/50 border border-slate-700 py-3 px-5 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-smooth placeholder:text-slate-600 font-medium" 
                        type="password"  
                        placeholder='••••••••'/>
                    </div>
                    <button className='mt-4 bg-blue-600 text-white font-semibold py-4 rounded-xl hover:bg-blue-500 active:scale-[0.98] transition-smooth shadow-lg shadow-blue-500/25'>
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login