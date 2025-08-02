'use client'
import { SearchSchema } from "@/src/types"
import { useRouter } from "next/navigation"
import { renderZodErrors } from "@/src/utils"


export default function ProductSearchForm() {
  const router = useRouter()

  const handleSearch = (formData: FormData) => {
    const data = {
      search : formData.get('search')
    }
    const result = SearchSchema.safeParse(data)
    if (!result.success){
      renderZodErrors(result.error.issues)
      return;
    }

    router.push(`/admin/products/search?search=${result.data.search}`)
    
  }


  return (
    <form className="flex items-center" action={handleSearch}>
      <input 
        type="text"
        placeholder="Search product"
        className="p-2 placeholder-gray-400 bg-white w-full"
        name="search"
        />

        <input 
          type="submit" 
          className="bg-indigo-600 uppercase p-2 text-white cursor-pointer hover:bg-indigo-700 "
          value={'Search'}  
        />
    </form>
  )
}
