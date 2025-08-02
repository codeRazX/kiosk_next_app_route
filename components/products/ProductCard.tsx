import { Product } from "@prisma/client"
import Image from "next/image"
import { formatCurrency } from "@/src/utils"
import AddProductButton from "./AddProductButton"
import { getImagePath } from "@/src/utils"

type ProductCardProps = {
  product: Product
}

export default function ProductCard({product} : ProductCardProps) {

  const imagePath = getImagePath(product.image)

  return (
    <div className="shadow-md bg-white">
      <div className="w-full relative h-[400px]">
        <Image 
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          src={imagePath}
          alt={`Image Product ${product.name}`}
        />
      </div>

      <div className="p-5">
        <h3 className="text-2xl font-bold">{product.name}</h3>
        <p className="text-4xl text-amber-500 mt-5 font-black">{formatCurrency(product.price)}</p>
        <AddProductButton product={product} />
      </div>

    </div>
  )
}
