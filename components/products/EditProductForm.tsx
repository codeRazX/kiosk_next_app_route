'use client'
import { NewProductSchema } from "@/src/types"
import { renderZodErrors } from "@/src/utils"
import updateProduct from "@/src/action/edit-product"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"
import { useParams } from "next/navigation"

export default function EditProductForm({children} : {children: React.ReactNode}) {

  const params = useParams()
  const id = params.id!
  const router = useRouter()

  const handleSubmit = async (formData: FormData) => {
    const data = Object.fromEntries(formData)
    const result = NewProductSchema.safeParse(data)
   
    if (!result.success){
      renderZodErrors(result.error.issues)
      return
    }
   
    const response = await updateProduct(data, String(id))
    if(response?.errors){
      renderZodErrors(response.errors)
      return;
    }

    toast.success('Product updated successfully')
    router.push('/admin/products')
  }

  return (
    <div className="bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto">
      <form action={handleSubmit} className="space-y-5">
        {children}
        <input 
          type="submit" 
          className="bg-indigo-600 hover:bg-indigo-800 text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer" 
          value={'Save Changes'} 
        />
      </form>
    </div>
  )
}
