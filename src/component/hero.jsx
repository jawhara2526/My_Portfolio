import logo from "../headerimages/logo.png"
import img1 from "../headerimages/img2.png"
import { Link } from "react-router-dom"
import { useState } from "react"



function Hero(){
  // const [IsMenuOpen, setIsMenuOpen] = useState(false)
  // const HandleMenuOpen = () => {
  //   setIsMenuOpen(true)
  // }
  // const HandleMenuClose = () => {
  //   setIsMenuOpen(false)
  // } 
      return <div>
        <div className="w-full bg-green-950 text-white mt-6 sm: ">
             <div className="flex w-full   justify-between gap-4 mt-6 items-center  ">
                   <img className="w-[100px} h-[100px]" src={logo} alt="" />
                   <ul className=" sm:flex hidden justify-center gap-6 mr-10 hiddden  text-2xl font-semibold">
                     <Link to="/"><li>Home</li></Link>  
                     <Link to="/About"><li>About</li></Link>
                     <Link to="/Contact" ><li>Contact</li></Link>
                   </ul>
                      <button  className="bg-green-900  w-[200px] hidden h-[50px] text-2xl text-white rounded-2xl mr-4">Hire Me</button>
                      <div className="sm:hidden absolute right-3">
                         <i class="fa-solid fa-bars text-3xl text-white  right-3"></i>
                         {/* <i class="fa-solid fa-x text-3xl text-white "></i> */}
                      </div> 
              </div>
                   <div className="sm:flex">
                    <div className="ml-8 ">
                    <h2>Hi,I  am Zahra Ibrahim</h2>
                    <h1>Full Stack Web Developer</h1>
                    <p>I like web development and graphic design  and i have been working for my portofolio <br /> since 2024 . I can give your business a new creative start right now</p>
                    <div className="flex px-2 py-2 text-[16px]">
                     <Link to="/View"><button  className="bg-green-900 px-4 py-2 p-6 rounded-2xl mr-4 mt-3">Hire Me</button></Link>
                     <button  className="bg-green-400 px-4 py-2 p-6 rounded-2xl mr-4">My Portofolio</button>
                     </div>
                   </div>
                   <div>
                   <img className="w-[500px] h-[300px]" src={img1} alt="" />
                   </div>
                   </div>
           
            </div>
    </div>
}
export default Hero