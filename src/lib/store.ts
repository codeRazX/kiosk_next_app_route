import { Product } from '@prisma/client'
import {create} from 'zustand'
import { devtools } from 'zustand/middleware'
import type { ProductStore } from '../types'

interface StoreType {
  order: ProductStore[],
  addToCart: (product: Product) => void,
  increaseQuantity : (id: Product['id']) => void,
  decreaseQuantity : (id: Product['id']) => void,
  deleteProduct: (id: Product['id']) => void,
  clearOrder : () => void
}

const useStore = create<StoreType>()(
  devtools(((set, get) => ({
  order: [],
  
  addToCart: (product) => {
    const productStore = get().order.findIndex(p => p.id === product.id)
    const {categoryId, image, ...data} = product

    void categoryId
    void image

    set((state) => ({
      order: productStore !== -1 ? state.order.map(p => (
        p.id === product.id ? {...p, quantity: p.quantity + 1, subtotal: (p.quantity + 1) * p.price } : p
      )) : [...state.order, {...data, quantity: 1, subtotal: 1 * product.price}]
    }))
  },

  increaseQuantity: (id) => {
   
    set(state => ({
      order: state.order.map(item => (
        item.id === id ? {...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price} : item
      ))
    }))

  },

  decreaseQuantity: (id) => {
    const productStore = get().order.findIndex(p => p.id === id)
    if(get().order[productStore].quantity === 1) return
    

    set(state => ({
      order: state.order.map(item => (
        item.id === id ? {...item, quantity: item.quantity - 1, subtotal: (item.quantity - 1) * item.price} : item
      ))
    }))
  },

  deleteProduct: (id) => {
    set(state => ({
      order : state.order.filter(item => item.id !== id)
    }))
  },

  clearOrder : () => {
    set(() => ({
      order: []
    }))
  }


}))
))

export default useStore