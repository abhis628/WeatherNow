import { BrowserRouter, Route, Routes } from "react-router-dom"
import Search from "./pages/Search"
import Details from "./pages/Details"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import About from "./pages/About"
import Contect from "./pages/Contect"


const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>

    <div className="min-h-screen bg-gray-100 p-4">
       <Routes>

         <Route path="/" element={<Home/>}/>
         <Route path="/search" element={<Search/>}/>
         <Route path="/details/:city" element={<Details/>}/>
         <Route path="/about" element={<About/>}/>
         <Route path="/contect" element={<Contect/>}/>
         <Route path="/login" element={<Login/>}/>
         <Route path="/signup" element={<Signup/>}/>
       </Routes>


     </div>  

       <Footer/>

     
    </BrowserRouter>



  
  )
}

export default App