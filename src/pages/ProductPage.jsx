import { useNavigate, useParams } from "react-router-dom"
import { getProductById } from "../data/products"
import { useEffect, useState } from "react"
import { useCart } from "../context/CartContext"

export const ProductPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState(null)
    const { cartItems, addToCart } = useCart()


    useEffect(() => {
        const product = getProductById(Number(id))
        if (!product) {
            navigate('/', { replace: true })
        }
        setProduct(product)
    }, [id])
    if (!product) {
        return <div>Product not found</div>
    }
    const productInCart = cartItems.find(item => item.id === product.id)
    const productQuantityLabel = productInCart ? `(${productInCart.quantity})` : ''
    const handleAddToCart = () => {
        addToCart(product.id)
    }

    return (
        <div className="page">
            <div className="container">
                <div className="product-detail">
                    <div className="product-detail-image">
                        <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-detail-content">
                        <h1 className="product-detail-name">{product.name}</h1>
                        <p className="product-detail-price">${product.price}</p>
                        <p className="product-detail-description">{product.description}</p>
                        <button className="btn btn-primary" onClick={handleAddToCart}>Add to Cart {productQuantityLabel}</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
