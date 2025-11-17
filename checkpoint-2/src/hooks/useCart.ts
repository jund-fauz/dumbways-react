import { CartContext } from "@/context/CartContext";
import { useContext } from "react";

export function useCart() {
    const context = useContext(CartContext)
    if (!context) throw new Error('useCart must be within an CartProvider')
    return context
}