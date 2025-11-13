import { Link } from "react-router-dom";

export function ProductCard({ id, name, price, image }: { id: number, name: string; price: number; image: string }) {
    return (
        <Link to={`/products/${id}`} className="border-gray-300 p-4 border rounded-xl text-left max-w-52 my-4 mx-auto">
            <img src={image} alt={name} className="w-full h-auto rounded-xl" />
            <h2 className="text-xl mt-3 mb-2">{name}</h2>
            <p className="text-green-600 font-bold">${price}</p>
        </Link>
    )
}