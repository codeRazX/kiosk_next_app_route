import EditProductForm from "@/components/products/EditProductForm"
import ProductForm from "@/components/products/ProductForm"
import GoBackButton from "@/components/ui/GoBackButton"
import Heading from "@/components/ui/Heading"
import { prisma } from "@/src/lib/prisma"
import { Product } from "@prisma/client"
import { notFound } from "next/navigation"

const getProductById = async (productId: Product['id']) => {
  const product = await prisma.product.findUnique({
    where: {
      id: productId
    }
  })

  if (!product) {
    notFound()
  }

  return product
}

export default async function EditProductsPage ({params} : {params: Promise<{id: Product['id']}>}){
  const {id} = await params
  const product = await getProductById(id)


  return (
   <>
    <Heading>Edit Product: {product.name}</Heading>
    <GoBackButton />
    <EditProductForm>
      <ProductForm product={product}/>
    </EditProductForm>
   </>
  )
}