import Heading from "@/components/ui/Heading"
import Link from "next/link"

export default function NotFoundProduct() {
  return (

    <div className="w-full text-center space-y-5 my-10">
      <Heading>404 - Product not Found</Heading>
      <Link 
        href={'/admin/products'}
        className="bg-amber-400 text-xl px-10 py-3 text-center font-bold cursor-pointer hover:bg-amber-300 transition-colors w-auto"
      >Back to Products</Link>
    </div>
  )
}


