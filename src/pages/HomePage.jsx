import { getProducts } from "../data/products";
import { ProductCard } from "../components/ProductCard";

export const HomePage = () => {
    const products = getProducts();
    return (
        <div className="page">
            <div className="home-hero">
                <h1>Welcome to ReactShop</h1>
                <p>Buy your favorite products now</p>
            </div>
            <div className="container">
                <h2 className="page-title">Our Products</h2>
                <div className="product-grid">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}
