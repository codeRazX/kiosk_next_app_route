'use server'
import { prisma } from "../lib/prisma"
import { NewProductSchema } from "../types"


export default async function createProduct(data: unknown) {
 
  const result = NewProductSchema.safeParse(data)
  
  if (!result.success){
    return {
      errors: result.error.issues
    }
  }

  await prisma.product.create({
    data: result.data
  })
  
}
