import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import LenisScroll from './components/lenis';
import Navbar from './components/Navbar';
import SoftBackdrop from './components/SoftBackdrop';
import Home from './pages/Home';
import Result from './pages/Result';
import Genetator from './pages/Genetator';
import MyGeneration from './pages/MyGeneration';
import Plans from './pages/Plans';
import Loading from './pages/Loading';

function App() {
	return (
		<>
			<SoftBackdrop />
			<LenisScroll />
			<Navbar />
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/generate' element={<Genetator />} />
				<Route path='/result/:projectId' element={<Result />} />
				<Route path='/my-geneations' element={<MyGeneration />} />
				<Route path='/plans' element={<Plans />} />
				<Route path='/loading' element={<Loading />} />

			</Routes>
				

			<Footer />
		</>
	);
}
export default App;