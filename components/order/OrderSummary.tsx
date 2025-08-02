'use client'
import { toast } from "react-toastify"
import useStore from "@/src/lib/store"
import ProductDetails from "./ProductDetails"
import { useMemo } from "react"
import { formatCurrency, renderZodErrors } from "@/src/utils"
import { createOrder } from "@/src/action/create-order-action"
import { OrderSchema } from "@/src/types"

export default function OrderSummary() {

  const order = useStore(state => state.order)
  const clearOrder = useStore(state => state.clearOrder)
  const total = useMemo(() => order.reduce((acc, item) => acc + (item.price * item.quantity), 0) ,[order])

  const handleCreateOrder = async (formData : FormData) => {
    const data = {
      name: formData.get('name'),
      total,
      order
    }
    const result = OrderSchema.safeParse(data)
    if (!result.success){
      renderZodErrors(result.error.issues)
      return;
    }
    
    const response = await createOrder(data)
    if (response?.errors){
      renderZodErrors(response.errors)
      return;
    }
    
    toast.success('Order placed successfully', {toastId: 'Order placed successfully'})
    clearOrder()
  }

  return (
    <aside className="lg:h-screen lg:overflow-y-scroll md:w-64 lg:w-96 p-5">
      <h1 className="text-4xl text-center font-black">My Order</h1>

      {!order.length ? 
        <p className="text-center my-10">The order is empty</p> :
        (
          <div className="mt-5">
            {order.map(item => (
              <ProductDetails 
                key={item.id}
                item={item}
              />
            ))}

            <p className="text-2xl mt-20 text-center">
              Total to pay: {''}
              <span className="font-bold">{formatCurrency(+total.toFixed(2))}</span>
            </p>

            <form 
              className="w-full mt-10 space-y-5"
              action={handleCreateOrder}  
            >
              <div>
                <label htmlFor="name" className="sr-only">Your Name:</label>
                <input 
                  type="text"
                  className="w-full p-2 border border-gray-200 bg-white" 
                  id="name"
                  name="name"
                  placeholder="Type your name"
                />
              </div>
              <input 
                type="submit" 
                className="py-2 rounded uppercase text-white bg-black w-full text-center cursor-pointer font-bold"
                value={'Confirm order'}
              />
            </form>
          </div>
        )
      }
    </aside>
  )
}
