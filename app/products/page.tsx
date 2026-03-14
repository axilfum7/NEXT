import { CategoryType, ProductType } from "@/types";
import { GetAll } from "@/service";
import ProductContent from "@/modules/ProductContent";

const Products = async () => {
    const product: ProductType[] = await GetAll("/products")
    const category: CategoryType[] = await GetAll("/category")
    // const data = await Promise.all([product, category])

    return <ProductContent product={product} category={category}/>
}

export default Products