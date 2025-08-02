'use client'
import { Category } from "@prisma/client"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"

type CategoryIconProps = {
  category : Category
}


export default function CategoryIcon({category} : CategoryIconProps) {

  const params = useParams<{category: string}>()

  return (
    <>
      <div className={`flex items-center gap-4 w-full border-t border-gray-200 p-3 last-of-type:border-b ${params.category === category.slug ? 'bg-amber-400 shadow-md' : ''}`}>
        <div className="w-16 h-16 relative">
          <Image 
            fill
            src={`/icon_${category.slug}.svg`} 
            alt="Icon Category" />
        </div>
        <Link className="font-bold text-xl hover:font-extrabold" href={`/order/${category.slug}`}>{category.name}</Link>
      </div>
    </>
  )
}
