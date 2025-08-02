'use server'
import { Product } from "@prisma/client";
import { NewProductSchema } from "../types";
import { prisma } from "../lib/prisma";

export default async function updateProduct (data: unknown, id: Product['id'])  {
  const result = NewProductSchema.safeParse(data)
  
  if (!result.success){
    return {
      errors: result.error.issues
    }
  }

  await prisma.product.update({
    where: {
      id
    },
    data: result.data
  })

}