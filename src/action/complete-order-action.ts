'use server'
import { prisma } from "../lib/prisma"
import { revalidatePath } from "next/cache"

export const completeOrder = async (formData: FormData) => {
  const orderId = formData.get('order_id')?.toString()
  if (!orderId) return
 
  try{
    await prisma.order.update({
      where: {
        id: orderId
      },
      data: {
        status: true,
        orderReadyAt: new Date(Date.now())
      }
    })
    revalidatePath('/admin/orders', 'page')
  }
  catch(error){
    console.log(error)
  }
}