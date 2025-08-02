import Link from "next/link"


type ProductPaginationProps = {
  page : number,
  totalPages: number
}

export default function ProductPagination({page, totalPages} : ProductPaginationProps) {

  const pages = Array.from({length: totalPages}, (_, index) => index + 1)
  
  return (

    <nav className="flex justify-center py-10"> 
      {page > 1 && (
        <Link
          href={`/admin/products?page=${page - 1}`}
          className="bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-9"
        >&laquo;</Link>
      )}

      {pages.map(p => (
        <Link
          key={p}
          href={`/admin/products?page=${p}`}
          className={` px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-9 ${p === page ? 'font-bold bg-amber-400 shadow-md' : 'bg-white'}`}
        >{p}</Link>
      )) 
      }

      {page < totalPages && (
        <Link
          href={`/admin/products?page=${page + 1}`}
          className="bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-9"
        >&raquo;</Link>
      )}
    </nav>
  )
}
