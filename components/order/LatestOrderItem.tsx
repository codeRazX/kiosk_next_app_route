import { OrderWithProducts } from "@/src/types"
import { formatCurrency } from "@/src/utils"

type LatestOrderItemProps = {
  order: OrderWithProducts
}

export default function LatestOrderItem({order} : LatestOrderItemProps) {
  return (
    <div className="bg-white shadow p-5 space-y-5 rounded-lg">
      <p className="text-2xl font-extrabold text-slate-600">
        Client: {order.name}
      </p>

      <ul
        className="divide-y divide-gray-200 border-t border-gray-200 text-sm font-medium text-gray-500"
        role="list"
      >
        {order.orderProducts.map(product => (
          <li key={product.id} className="flex gap-2 py-6 text-lg items-center last-of-type:border-b border-gray-200">
            <span className="font-bold">
              ({product.quantity}) 
            </span>
            <p>{product.product.name}</p>
          </li>
        ))}
      </ul>

      <p className="text-xl text-slate-600 font-bold mt-5">{formatCurrency(order.total)}</p>
    </div>
  )
}
