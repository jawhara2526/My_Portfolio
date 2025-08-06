import AE from  "../my projects/AeENERGY.png"
import coffee from "../my projects/coffee project.png"
import plantshop from "../my projects/planshop.png"
import event1 from "../my projects/event1.webp"
import event2 from "../my projects/event2.webp"
import event3 from "../my projects/event3.jpg"
import car from"../my projects/car rental.png"
import { Link } from "react-router-dom"
function Header(){
    return<>
    
         <h1 className="text-2xl font-semibold text-center mt-4 text-black">My Projects</h1>
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 ml-6  gap-2">
       
        <div className="w-[300px] h-[400px]   ">
            <img className="w-[500px] h-[200px]" src={AE} alt="" />
            <h1 className="text-2xl font-semibold">AE Energy</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
        </div>
    
        <div className="w-[300px] h-[300px] mt-10 ">
            <img className="w-[500px] h-[200px]" src={coffee} alt="" />
            <h1 className="text-2xl font-semibold">coffee</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
        </div>
    
        <div className="w-[300px] h-[400px] "> 
            <img  className="w-[500px] h-[200px]" src={plantshop} alt="" />
            <h1 className="text-2xl font-semibold">E-commerce Plan shop</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
        </div>
    
        <div className="w-[300px] h-[400px] ">
            <img className="w-[400px] h-[200px]" src={car} alt="" />
            <h1 className="text-2xl font-semibold">Car Rental Project</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
        </div>
        <Link to="View"><button  className="bg-green-900 px-4 py-2 p-6 rounded-2xl mt-3 sm:ml-240 text-white w-[100px] h-[50px]">View All </button></Link>
        </div>
             <h1 className="text-3xl  mb-5 font-semibold text-center mt-5">Events</h1>
        <div className="w-fullh-[400px] flex sm:flex-row flex-col justify-between gap-5">
           
            <div className="sm:w-[500px] w-[350px] h-[400px] ml-4">
                <img className="w-[350px] h-[200px]" src={event1} alt="" />
                <h1 className="text-2xl font-semibold">Full-stack Developer Profession in High Demand</h1>
                <p>Semarang, 22 September 2022 – Lintasarta conducted Lintasarta Developer Talk #2 on Thursday, 22 September 2022 in Semarang. Lintasarta Developer Talk is a developer gathering activity to promote CSR Lintasarta Cloudeka Digischool, as well as a forum for sharing knowledge related to programming with experts. </p>
            </div>
            <div  className="sm:w-[500px] w-[350px] h-[400px] ml-4">
                <img className="w-[350px] h-[200px]" src={event2} alt="" />
                <h1 className="text-2xl font-semibold">Full-stack Developer Profession in High Demand</h1>
                <p>Landing a Senior Full-Stack Developer role requires more than just technical know-how—it demands a deep understanding of how to build, scale, and maintain complex applications from the ground up. Interviewers for this position aren’t just looking for surface-level answers; they’re evaluating how well </p>
            </div>
            <div className="sm:w-[500px] w-[350px] h-[400px] ml-4">
                <img className="w-[350px] h-[200px]" src={event3} alt="" />
                <h1 className="text-2xl font-semibold">Basic Senior Full-Stack Developer Interview Questions and Answers</h1>
                <p>Semarang, 22 September 2022 – Lintasarta conducted Lintasarta Developer Talk #2 on Thursday, 22 September 2022 in Semarang. Lintasarta Developer Talk is a developer gathering activity to promote CSR Lintasarta Cloudeka Digischool, as well as a forum for sharing knowledge related to programming with experts.</p>
            </div>
             </div>


             <h1 className=" text-3xl font-semibold text-center mt-30 sm:mt-10">Testominals</h1>
            <div className=" w-full  mt-10 flex sm:flex-row flex-col items-center sm:justify-between gap-6">
            <div className="w-[300px]  h-[100px] ">
                <img  className="w-[200px] h-[200px] rounded-full"   src="https://plus.unsplash.com/premium_photo-1682144187125-b55e638cf286?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWVuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D" alt="" />
                <h1 className="text-2xl font-semibold">Abdi Hassn</h1>
                <p>Zahra ,She is profissional web  <br />developer.She deserve</p>
            </div>
            <div className="w-[300px] sm:mt-0 mt-50  justify-between h-[100px] text-center">
                <img  className="w-[200px] h-[200px] rounded-full"  src="https://images.unsplash.com/photo-1595956553066-fe24a8c33395?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWVuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D" alt="" />
                <h1  className="text-2xl font-semibold">Gacal Abdi</h1>
                <p>She is profissional web developer.she work my projects </p>
            </div>
            <div className=" w-[300px] sm:mt-0 mt-50  justify-between gap-4 text-center" >
                <img className="w-[200px] h-[200px] rounded-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuet7_64CM-fqX4vu1ARM3r_mtmo3Ywcd_-g&s" alt="" />
                <h1  className="text-2xl font-semibold">Hana Ahmed </h1>
                <p>she is good person</p>

            </div>
            <div className="w-[300px] sm:mt-0 mt-10  justify-between gap-4 text-center">
                <img className=" w-[200px] h-[200px] rounded-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm9BWJJvoffhFesnYtxgOXhG0tlTJqvXJdGg&s" alt="" />
                <h1 className="text-2xl font-semibold">Ishwaq Abdi</h1>
                <p>she is full stack web developer.</p>
            </div>
        </div>

        {/* footer */}
       
        
    </>
}
export default Header


