// app/layout.tsx
import "./globals.css";
import Navbar from "./_components/Navbar";


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="bg-slate-50 text-slate-800 antialiased">
<Navbar />
<main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
{children}
</main>
</body>
</html>
);
}