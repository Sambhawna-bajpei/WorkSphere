import React from 'react'
import { useState } from 'react';

const Login = ({handleLogin}) => {

    const[email, setEmail] =  useState('')
    const[password, setPassword] = useState('')
    const submitHandler = (e) => {
        e.preventDefault();
        handleLogin(email,password)
        console.log("Form submitted!");

        setEmail('')
        setPassword('')
        
    }
    return(
        <div className=' flex h-screen w-screen items-center justify-center'>
            <div className='border-2 text-white rounded-lg p-20 border-emerald-300'>
                <form 
                onSubmit={(e) => {
                    submitHandler(e);
                }}
                className=' flex flex-col items-center justify-center gap-4'>
                    <input
                    value={email}
                    onChange={(e) =>{
                        setEmail(e.target.value)
                    }}
                     required className ="bg-transparent border border-green-300 py-3 px-5 rounded-full" type="email" placeholder='Enter your email' />
                    <input
                    value={password}
                    onChange={(e) =>{
                        setPassword(e.target.value)
                    }}
                     required className ="bg-transparent border border-green-300 py-3 px-5 rounded-full" type="password"  placeholder='Enter Password'/>
                    <button className='mt-7 bg-emerald-500 border-none text-xl px-5 py-3 rounded-full hover:bg-emerald-300 placeholder:text-white'>Log in</button>
                </form>
            </div>
        </div>
    )
}

export default Login