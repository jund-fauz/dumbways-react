import { useState } from "react";

export function ProductCard({ name, price, image, addCount }: { name: string; price: number; image: string, addCount: () => void }) {
    const [checked, setChecked] = useState(false)
    return (
        <div className="product-card">
            <img src={image} alt={name} className="product-image" />
            <h2 className="product-name">{name}</h2>
            <p className="product-price">${price}</p>
            <button onClick={() => {
                if(!checked) addCount()
                setChecked(true)
            }} style={{ backgroundColor: checked ? 'green' : 'red' }}>{checked ? 'Sudah masuk keranjang' : 'Masukkan ke keranjang'}</button>
        </div>
    )
}