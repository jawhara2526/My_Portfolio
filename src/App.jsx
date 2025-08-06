import { Route, Routes } from "react-router-dom"
import Home from "./pages/home"
import About from "./About"
import Contact from "./contact"
import View from "./pages/view"






function App(){
  
  return <>
    
<Routes>

<Route  path="/" element={<Home/>}/>
<Route  path="/About" element={<About/>}/>
<Route  path="/Contact" element={<Contact/>}/>
  <Route path="/View" element={<View/>}></Route>  





</Routes>
   
   
   
  

  </>
}

export default App