export function ProductCard({ name, price, image }: { name: string; price: number; image: string }) {
    return (
        <div className="product-card">
            <img src={image} alt={name} className="product-image" />
            <h2 className="product-name">{name}</h2>
            <p className="product-price">${price}</p>
        </div>
    )
}