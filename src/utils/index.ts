import { toast } from "react-toastify"

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

export const renderZodErrors = (errors : unknown) => {
  if (errors !== null && errors !== undefined &&  Array.isArray(errors)){
    errors.forEach(issue => toast.error(issue.message, {toastId: issue.message}))
  }
}

export const getImagePath = (imagePath: string) => {
  const cloudinaryBaseUrl= 'https://res.cloudinary.com'
  if (imagePath.startsWith(cloudinaryBaseUrl)){
    return imagePath
  } else {
    return `/products/${imagePath}.jpg`
  }
}