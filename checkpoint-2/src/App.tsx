import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import { Button } from './components/ui/button'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { Cart } from './pages/Cart'
import { ProductDetail } from './pages/ProductDetail'
import { CartProvider } from './context/CartProvider'

function App() {
	return (
		<CartProvider>
			<BrowserRouter>
				<div className='flex justify-center gap-4 pb-5 mb-5 border-b'>
					<Button variant='outline' asChild>
						<Link to='/'>Home</Link>
					</Button>
					<Button variant='outline' asChild>
						<Link to='/products'>Products</Link>
					</Button>
					<Button variant='outline' asChild>
						<Link to='/cart'>Cart</Link>
					</Button>
				</div>
				<Routes>
					<Route path='/' element={<Home />} />
					<Route path='/products' element={<Products />}>
						<Route path=':productId' element={<ProductDetail />} />
					</Route>
					<Route path='/cart' element={<Cart />} />
				</Routes>
			</BrowserRouter>
		</CartProvider>
	)
}

export default App