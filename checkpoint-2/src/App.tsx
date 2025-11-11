import { useState } from 'react'
import './App.css'
import { ProductCard } from './components/ProductCard'

function App() {
	const [count, setCount] = useState(0)
	const addCount = () => setCount(count + 1)

	return (
		<>
			<div className='main'>
				<ProductCard
					name='Sepatu'
					image='https://www.skechers.id/media/catalog/product/cache/385762a622ece62f2fa8ee98fb5e338a/0/8/0888-SKE232838OFW0NA11H-2.jpg'
					price={250000}
					addCount={addCount}
				/>
				<ProductCard
					name='Kaos'
					image='https://contents.mediadecathlon.com/p2606947/k$1c9e0ffdefc3e67bdeabc82be7893e93/kaos-lari-pria-dry-merah-decathlon-8771124.jpg?f=1920x0&format=auto'
					price={150000}
					addCount={addCount}
				/>
				<ProductCard
					name='Celana'
					image='https://contents.mediadecathlon.com/p1976124/k$1d6ae1d0ef5405c487c641293f21307b/celana-panjang-mendaki-off-road-pria-reguler-nh500-abu-abu-quechua-968672.jpg?f=1920x0&format=auto'
					price={200000}
					addCount={addCount}
				/>
				<ProductCard
					name='Topi'
					image='https://upload.jaknot.com/2025/03/images/products/23d44e/original/flb-topi-baseball-cap-polos-detail-polkadot-mz237.jpg'
					price={100000}
					addCount={addCount}
				/>
			</div>
			<div>Jumlah pesanan: {count} item</div>
		</>
	)
}

export default App
