'use client'
import useStore from "@/src/lib/store"
import { Product } from "@prisma/client"

type AddProductButtonProps = {
  product: Product
}

export default function AddProductButton({product} : AddProductButtonProps) {
  const addProduct = useStore(state => state.addToCart)

  return (
    <button
        type="button"
        className="w-full p-3 bg-indigo-600 hover:bg-indigo-800 text-white uppercase font-bold cursor-pointer mt-5"
        onClick={() => addProduct(product)}
      >Add Product</button>
    
  )
}
