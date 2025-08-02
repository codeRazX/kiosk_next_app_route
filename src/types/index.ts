import { Category, Order, OrderProducts, Product } from "@prisma/client";
import { z } from 'zod'

export type ProductStore = Pick<Product, 'id' | 'name' | 'price'> & {
  quantity: number
  subtotal: number
}

export const OrderSchema = z.object({
  name: z.string().min(1, 'Your Name is Required'),
  total: z.number().min(1, 'There are issues with your order'),
  order: z.array(z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    quantity: z.number(),
    subtotal: z.number()
  }))
})


export const SearchSchema = z.object({
  search: z.string().trim().min(1, 'Search is required')
})

export const NewProductSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  price: z.string()
        .trim()
        .transform(value => parseFloat(value))
        .refine(value => value > 0, 'Price must be greather than 0'),
  categoryId: z.string()
        .trim()
        .transform(value => parseInt(value))
        .refine(value => value > 0, 'Category is required'),
  image: z.string().min(1, 'Image is required')
})

export type OrderWithProducts = Order & {
  orderProducts : (OrderProducts & {
    product: Product
  })[]
}

export type ProductWithCategory = Product & {
  category : Category
}