'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";

type AdminRouteProps = {
  link: {
    url: string;
    text: string;
    blank: boolean;
  }
}

export default function AdminRoute({link} : AdminRouteProps) {
  const path = usePathname()
  const isActive = path.startsWith(link.url)

  return (
    <Link
      href={link.url}
      className={`w-full text-lg text-center md:text-left font-bold hover:font-extrabold border-t border-gray-200 last-of-type:border-b p-4 ${isActive? 'bg-amber-400 shadow-md' : ''}`}
      target={link.blank ? '_blank' : ''}
    >{link.text}</Link>
  )
}
