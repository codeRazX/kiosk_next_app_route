import OrderCard from "@/components/order/OrderCard"
import Heading from "@/components/ui/Heading"
import { prisma } from "@/src/lib/prisma"
import { revalidatePath } from "next/cache"


const getOrders = async () => {
  return await prisma.order.findMany({
    where: {
      status: false
    },
    include: {
      orderProducts: {
        include: {
          product: true
        }
      }
    }
  })
 
}

export default async function OrdersPage() {

  const orders = await getOrders()

  const refreshOrders = async () => {
    'use server'
    revalidatePath('/admin/orders')
  }
 
  return (
    <>
      <Heading>Manage orders</Heading>
      <form action={refreshOrders}>

        <input 
          type="submit"
          value={'Refresh Orders'}
          className="bg-amber-400 w-full md:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer hover:bg-amber-300 transition-colors"
        />
      </form>
      {orders.length ? 
      (
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5 mt-5">
          {orders.map(order => (
            <OrderCard key={order.id} order={order}/>
          ))}
        </div>
      ) : <p className="text-center mt-5">No pending orders</p>
      }
    </>
  )
}
