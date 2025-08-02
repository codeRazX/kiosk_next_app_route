import AddProductForm from "@/components/products/AddProductForm";
import Heading from "@/components/ui/Heading";
import ProductForm from "@/components/products/ProductForm";
import GoBackButton from "@/components/ui/GoBackButton";

export default function CreateProductPage() {
  return (
    <>
      <Heading>New Product</Heading>
      <GoBackButton />
      <AddProductForm>
        <ProductForm/>
      </AddProductForm>
    </>
  )
}
