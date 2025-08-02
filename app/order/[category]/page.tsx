import ProductCard from "@/components/products/ProductCard";
import Heading from "@/components/ui/Heading";
import { prisma } from "@/src/lib/prisma";

const getProducts = async (category: string) => {

  const products = await prisma.product.findMany({
    where: {
      category: {
        slug: category
      }
    }
  })

  return products
}

export default async function OrderPage({ params }: { params: Promise<{ category: string }> }) {

  const { category } = await params;
  const products = await getProducts(category)

  return (
    <>
      <Heading>Choose and customize your order below</Heading>
      <div className="w-full grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4 items-start md:pb-10">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
            />
          ))}
      </div>
    </>
  )
}