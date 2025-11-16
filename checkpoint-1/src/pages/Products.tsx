import {
	Card,
	CardAction,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog'
import { api } from '@/services/api'
import { useEffect, useState } from 'react'

type ProductType = {
	id: number
	title: string
	description: string
}

export function Products() {
	const [products, setProducts] = useState<ProductType[]>([])
	const [loading, setLoading] = useState(false)
	const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(
		null
	)

	useEffect(() => {
		setLoading(true)
		const fetchData = async () => {
			try {
				const res = await api.get('/products')
				setProducts(res.data)
			} catch (error) {
				console.error('Gagal fetch data products', error)
			} finally {
				setLoading(false)
			}
		}
		fetchData()
	}, [])

	return (
		<div className='p-4'>
			<h1 className='mb-4 text-4xl font-bold'>ProductsPage</h1>
			{loading ? (
				<p className='text-center'>Loading...</p>
			) : (
				<ul className='grid grid-cols-1 gap-4 mb-4 sm:grid-cols-2 md:grid-cols-3'>
					{products.map((product) => (
						<Dialog key={product.id}>
							<DialogTrigger asChild>
								<Card
									onClick={() => setSelectedProduct(product)}
									className='transition cursor-pointer hover:shadow-md'
								>
									<CardHeader>
										<CardTitle>{product.title}</CardTitle>
										<CardDescription className='truncate'>
											{product.description}
										</CardDescription>
										<CardAction></CardAction>
									</CardHeader>
								</Card>
							</DialogTrigger>
							<DialogContent>
								<DialogHeader>
									<DialogTitle>{selectedProduct?.title}</DialogTitle>
									<DialogDescription>
										{selectedProduct?.description}
									</DialogDescription>
								</DialogHeader>
							</DialogContent>
						</Dialog>
					))}
				</ul>
			)}
		</div>
	)
}
