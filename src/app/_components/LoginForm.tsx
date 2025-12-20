"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "../actions/auth";

type LoginState = {
  error: string;
  success: boolean;
};

const initialState: LoginState = {
  error: "",
  success: false,
};

const LoginForm = () => {
  const router = useRouter();

  const [state, formAction] = React.useActionState(
    loginAction,
    initialState
  );

  // ✅ Redirect after successful login
  useEffect(() => {
    if (state.success) {
      router.push("/contact");
    }
  }, [state.success, router]);

  return (
    <form action={formAction} className="space-y-4">
      {/* Error message */}
      {state.error && (
        <div className="rounded-md bg-red-100 text-red-700 px-4 py-2 text-sm">
          {state.error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          name="email"
          required
          placeholder="Enter your email"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          type="password"
          name="password"
          required
          placeholder="Enter your password"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
        />
      </div>

      <button
        type="submit"
        className="w-full mt-3 rounded-md bg-blue-600 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Login
      </button>
    </form>
  );
};

export default LoginForm;
