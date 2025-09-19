
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/plans", label: "Plans" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar(){
  const pathname = usePathname();
  return (
    <header className="w-full border-b bg-white">
      <nav className="container flex items-center gap-6 h-14 text-sm">
        <Link href="/" className="font-semibold">Desert Sunset Electrical</Link>
        {links.map(l => (
          <Link key={l.href} href={l.href}
            className={`px-2 py-1 rounded ${pathname===l.href ? "bg-orange-500 text-white" : "hover:bg-neutral-100"}`}>
            {l.label}
          </Link>
        ))}
        <div className="ml-auto hidden sm:flex items-center gap-3 text-xs text-neutral-600">
          <span>ROC #329664</span>
          <span>•</span>
          <a href="tel:+15203495277" className="hover:underline">(520) 349-5277</a>
        </div>
      </nav>
    </header>
  );
}
