import { Routes, Route, Outlet } from 'react-router-dom'
import NavBar from "./components/Navbar";
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Service from './components/Service'
function Layout() { 
 return ( 
 <>
 <NavBar />
 <main style={{ minHeight: "100vh", marginTop: "1rem" }}>
 <Outlet /> 
 </main>
 </>
 ) 
} 
function App() {
	return (
		<>
			<Routes>
				<Route path="/" element={<Layout />}>
					<Route index element={<Home />} />
					<Route path="about" element={<About />} />
					<Route path="contact" element={<Contact />} />
					<Route path="services" element={<Service />} />
				</Route>
			</Routes>
		</>
	);

}
export default App