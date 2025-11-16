import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Products } from './pages/Products'
import { Header } from './components/Header'
import { AuthProvider } from './context/AuthProvider'
import { Login } from './pages/Login'
import { PrivateRoute } from './lib/PrivateRoute'

function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<Header />
				<Routes>
					<Route path='/' element={<Home />} />
					<Route path='/about' element={<About />} />
					<Route path='/login' element={<Login />} />
					<Route
						path='/products'
						element={
							<PrivateRoute>
								<Products />
							</PrivateRoute>
						}
					/>
				</Routes>
			</BrowserRouter>
		</AuthProvider>
	)
}

export default App
