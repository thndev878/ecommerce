import ProductsList from "../ProductsList";
import { products } from "../product-data";

export default function ProductsPage() {
  return (
    <>
      <h1>hello products!</h1>
      <ProductsList products={products} />
    </>
  );
}
