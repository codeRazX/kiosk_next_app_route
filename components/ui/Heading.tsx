
export default function Heading({children} : {children: React.ReactNode}) {
  return (
    <h1 className="my-10 font-bold text-2xl break-words">{children}</h1>
  )
}
