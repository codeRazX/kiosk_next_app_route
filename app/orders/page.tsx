import LatestOrderItem from "@/components/order/LatestOrderItem";
import Logo from "@/components/ui/Logo";
import { prisma } from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";

const getLatestOrders = async () => {
  return await prisma.order.findMany({
    take: 5,
    where: {
      orderReadyAt: {
        not: null
      }
    },
    orderBy: {
      orderReadyAt: 'desc'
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


export default async function OrdersPage () {

  const orders = await getLatestOrders()

  const refreshOrders = async () => {
    'use server'
    revalidatePath('/orders')
  }

  return (
    <>
      <h1 className="text-center mt-20 text-6xl font-black">Orders Ready</h1>
      <Logo />

      <form className="w-full my-20 flex justify-center px-5" action={refreshOrders}>

      <input 
        type="submit"
        value={'Refresh Latest Orders'}
        className="bg-amber-400 w-full md:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer hover:bg-amber-300 transition-colors"
      />
    </form>

     {orders.length ? 
      (
        <div className="grid grid-cols-1 gap-10 my-10 max-w-5xl mx-auto px-5">
          {orders.map(order => (
            <LatestOrderItem key={order.id} order={order}/>
          ))}
        </div>
      ) : <p className="text-center mt-5">No orders to show</p>
    }
    </>
  )
}