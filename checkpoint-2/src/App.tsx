import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Movies } from './pages/Movies'
import { MovieDetail } from './pages/MovieDetail'
import { Header } from './components/Header'
import { Login } from './pages/Login'
import { Provider } from './context/Provider'
import { PrivateRoute } from './lib/PrivateRoute'
import { Favorite } from './pages/Favorite'

function App() {
	return (
		<Provider>
			<BrowserRouter>
				<Header />
				<Routes>
					<Route path='/' element={<Movies />}>
						<Route path=':movieId' element={<MovieDetail />} />
					</Route>
					<Route path='/login' element={<Login />} />
					<Route
						path='/favorite'
						element={
							<PrivateRoute>
								<Favorite />
							</PrivateRoute>
						}
					/>
				</Routes>
			</BrowserRouter>
		</Provider>
	)
}

export default App
