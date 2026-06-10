import { createContext, useState, useContext } from "react"
import { getProductById } from "../data/products"

const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
    const [cartItems, setCart] = useState([])
    const addToCart = (productID) => {
        const existingItem = cartItems.find(item => item.id === productID)
        if (existingItem) {
            const currentQuantity = existingItem.quantity
            const updatedCartItems = cartItems.map(item => item.id === productID
                ? { ...item, quantity: currentQuantity + 1 }
                : item
            )
            setCart(updatedCartItems)
        } else {
            setCart([...cartItems, { id: productID, quantity: 1 }])
        }
    }
    const getCartItemsWithProducts = () => {
        return cartItems.map(item => ({
            ...item,
            product: getProductById(item.id)
        })).filter(item => item.product)
    }
    const removeFromCart = (productID) => {
        setCart(cartItems.filter(item => item.id !== productID))
    }
    const updateQuantity = (productID, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productID)
            return
        }
        const updatedCartItems = cartItems.map(item => item.id === productID
            ? { ...item, quantity: quantity }
            : item
        )
        setCart(updatedCartItems)
    }
    const getCartTotal = () => {
        const total = cartItems.reduce((total, item) => {
            const product = getProductById(item.id)
            return total + (product ? product.price * item.quantity : 0)
        }, 0)
        return total.toFixed(2)
    }
    const clearCart = () => {
        setCart([])
    }
    return (
        <CartContext.Provider value={{
            cartItems, addToCart, removeFromCart, clearCart, getCartItemsWithProducts,
            updateQuantity, getCartTotal
        }}>
            {children}
        </CartContext.Provider>
    )
}


export const useCart = () => {
    const { cartItems, addToCart, removeFromCart, clearCart, getCartItemsWithProducts, updateQuantity, getCartTotal } = useContext(CartContext)
    return { cartItems, addToCart, removeFromCart, clearCart, getCartItemsWithProducts, updateQuantity, getCartTotal }
}