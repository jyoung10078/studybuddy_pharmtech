import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="w-full bg-slate-900 text-white px-6 py-4 flex items-center">
      <Link
        href="/"
        className="text-xl font-bold tracking-tight hover:text-slate-300 transition-colors"
      >
        Study Buddy
      </Link>
    </nav>
  );
}
