// app/(auth)/register/page.tsx
import RegisterForm from "@/app/_components/RegisterForm";
import Link from "next/link";


export default function RegisterPage() {
return (
<div className="mx-auto max-w-md rounded-xl border bg-white p-6 shadow-sm">
<h1 className="mb-6 text-center text-2xl font-semibold">Create Account</h1>


<RegisterForm />


<p className="mt-4 text-center text-sm text-slate-600">
Already have an account?{" "}
<Link href="/login" className="text-blue-600 hover:underline">
Login
</Link>
</p>
</div>
);
}