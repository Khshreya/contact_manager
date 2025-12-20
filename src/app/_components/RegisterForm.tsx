// app/_components/RegisterForm.tsx
"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { registerAction } from "../actions/auth";

type RegisterState = {
  error: string;
  success: boolean;
};

const initialState: RegisterState = {
  error: "",
  success: false,
};

export default function RegisterForm() {
  const router = useRouter();

  const [state, formAction] = React.useActionState(
    registerAction,
    initialState
  );

  //  Redirect after successful register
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
        <label className="mb-1 block text-sm font-medium">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
          className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          required
          className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Register
      </button>
    </form>
  );
}
