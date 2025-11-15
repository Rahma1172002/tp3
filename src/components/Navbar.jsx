import { NavLink } from "react-router-dom";


import { RouterProvider, createBrowserRouter, Outlet } from 'react-router-dom'
import NavBar from "./NavBar"; 
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Services from './components/Services'
import Login from './components/Login'; 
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
 const router = createBrowserRouter([ 
 { 
 path: '/', 
 element: <Layout />, // parent avec NavBar
 children: [ 
 { index: true, element: <Home /> }, 
 { path: 'login', element: <Login /> }, 
 { path: 'about', element: <About /> }, 
 { path: 'contact', element: <Contact /> }, 
 { path: 'services', element: <Services /> } 
 ] 
 } 
 ]) 
 return ( 
<>
 <RouterProvider router={router} />
</>
 ); 
 
} 
export default App