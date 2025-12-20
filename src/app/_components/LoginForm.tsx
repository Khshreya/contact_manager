"use client";

import React, { useEffect } from "react";
import { loginAction } from "../actions/auth";

const initialState = { error: "" };

const LoginForm = () => {
  const [state, formAction] = React.useActionState(
    loginAction,
    initialState
  );

  // ✅ SHOW ALERT WHEN ERROR OCCURS
  useEffect(() => {
    if (state?.error) {
      alert(state.error);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-x-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          name="email"
          placeholder="Enter Your Email"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
        />
      </div>

      <div className="mt-3">
        <label className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          type="password"
          name="password"
          placeholder="Enter Your password"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
        />
      </div>

      <button
        type="submit"
        className="w-full mt-3 flex justify-center rounded-md bg-blue-600 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Login
      </button>
    </form>
  );
};
//export
export default LoginForm; 
