"use client";

import { useRouter } from "next/navigation";
import { logoutAction } from "../actions/auth";

const LogoutButton = () => {
  const router = useRouter(); // call the hook

  const handleLogout = async () => {
    try {
      await logoutAction();        // delete session on server
      router.push("/login");       // navigate to login
      router.refresh();            // refresh server components
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors cursor-pointer"
    >
      Logout
    </button>
  );
};

export default LogoutButton;
