import { redirect } from "next/navigation";
import ProductPagination from "@/components/products/ProductPagination";
import ProductTable from "@/components/products/ProductTable";
import Heading from "@/components/ui/Heading";
import { prisma } from "@/src/lib/prisma";
import Link from "next/link";
import ProductSearchForm from "@/components/products/ProductSearchForm";


const productsCount = async () => await prisma.product.count()

const getProducts = async (page: number, pageSize: number) => {
  const skip = (page - 1 ) * pageSize
 
  return await prisma.product.findMany({
    take: pageSize,
    skip,
    include: {
      category: true
    },
    orderBy: {
     category: {
      name: 'asc'
     }
    }
  })
}


export default async function ProductsPage({searchParams} : {searchParams: Promise<{page: string}>}) {

  const {page = '1'} = await searchParams
  const pageSize = 10
 
  if (+page < 0) redirect('/admin/products')

  const productsData = getProducts(Number(page), pageSize)
  const totalProductsData = productsCount()
  
  const [products, totalProducts] = await Promise.all([productsData, totalProductsData])
  const totalPages = (Math.ceil(totalProducts / pageSize))
  if (+page > totalPages) redirect('/admin/products')
  

  return (
    <>
      <Heading>Manage Products</Heading>
      <div className="flex flex-col gap-5 lg:flex-row lg:justify-between">
        <Link
          href={'/admin/products/new'}
          className="bg-amber-400 w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer hover:bg-amber-300 transition-colors"
        >Create Product</Link>

        <ProductSearchForm />
      </div>
      <ProductTable products={products}/>
      <ProductPagination page={+page} totalPages={totalPages}/>
    </>
  )
}
