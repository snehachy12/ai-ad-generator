import Navbar from './components/Navbar';
import Home from './pages/Home';
import SoftBackdrop from './components/SoftBackdrop';
import Footer from './components/Footer';
import LenisScroll from './components/lenis';
import { Route, Routes } from 'react-router-dom';
import Generator from './pages/generator';
import Result from './pages/result';
import Mygeneration from './pages/mygeneration';
import Community from './pages/community';
import Plan from './pages/plan';
import Loading from './pages/loading';

function App() {
	return (
		<>
			<SoftBackdrop />
			<LenisScroll />
			<Navbar />
			<Routes>
				<Route path='/' element={<Home />}/>
				<Route path='/generator' element={<Generator/>}/>
				<Route path='/result/:projectId' element={<Result />}/>
				<Route path='/mygeneration' element={<Mygeneration />}/>
				<Route path='/community' element={<Community/>}/>
				<Route path='/plan' element={<Plan />}/>
				<Route path='/loading' element={<Loading/>}/>
				 </Routes>
			
			<Footer />
		</>
	);
}
export default App;