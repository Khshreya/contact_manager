"use client"
import React from 'react'
import { loginAction } from '../actions/auth';


const LoginForm = () => {
  return (
   <form action={loginAction}className="space-x-4">
    <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input type="email" 
        name="email" 
        placeholder="Enter Your Email"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        />
    </div>

    <div className="mt-3">
        <label className="block text-sm font-medium text-gray-700">Password</label>
        <input type="password" 
        name="password" 
        placeholder="Enter Your password"
        required
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        />
    </div>
<button
  type="submit"
  className="w-full mt-3 mx-auto flex justify-center rounded-md bg-blue-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
>
  Login
</button>



   </form>
  )
}

export default LoginForm;
