// app/_components/Navbar.tsx
import Link from "next/link";
import LogoutButton from "./LogoutButton";
import { getSession } from "../_lib/session";


const Navbar = async () => {
const session = await getSession();


return (
<header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
<nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
<Link href="/" className="text-lg font-semibold text-blue-600">
Contact Manager
</Link>


<div className="flex items-center gap-4 text-sm">
{session ? (
<>
<Link href="/contact" className="hover:text-blue-600">
Contacts
</Link>
<LogoutButton />
</>
) : (
<>
<Link href="/login" className="hover:text-blue-600">Login</Link>
<Link href="/register" className="hover:text-blue-600">Register</Link>
</>
)}
</div>
</nav>
</header>
);
};


export default Navbar;