import Footer from "../component/footer"
import Hero from "../component/hero"
import AE from "../my projects/AeENERGY.png"
import coffee from "../my projects/coffee project.png"
import plantshop from "../my projects/planshop.png"
import car from "../my projects/car rental.png"
import furniture from "../my projects/furniture.png"
import lg from "../my projects/lg.png"

function View(){
    return <div >
        <Hero/>
        <div className="w-full h-full">
              <h1 className="text-2xl font-semibold text-center mt-4 text-black">My Projects</h1>
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 ml-6  gap-2">
                   
                
                    <div className="sm:w-[400px] w-[350px] h-[400px]   ">
                        <img className="w-[500px] h-[200px]" src={AE} alt="" />
                        <h1 className="text-2xl font-semibold">AE Energy</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
                    </div>
                
                    <div className="sm:w-[300px] w-[350px] h-[300px] mt-10 ">
                        <img className="w-[500px] h-[200px]" src={coffee} alt="" />
                        <h1 className="text-2xl font-semibold">coffee</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
                    </div>
                
                    <div className="sm:w-[400px] w-[350px] h-[400px] "> 
                        <img  className="w-[500px] h-[200px]" src={plantshop} alt="" />
                        <h1 className="text-2xl font-semibold">E-commerce Plan shop</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
                    </div>
                
                    <div className="sm:w-[400px] w-[350px] h-[400px] ">
                        <img className="w-[400px] h-[200px]" src={car} alt="" />
                        <h1 className="text-2xl font-semibold">Car Rental Project</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
                    </div>
                    
                    
               <div className="w-[300px] h-[300px]  ">
            <img src={furniture} alt="" />
             <h1 className="text-2xl font-semibold">Furniture</h1>
             <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
         </div>
    
         <div className="w-[300px] h-[300px] ">
             <img src={lg} alt="" />
             <h1 className="text-2xl font-semibold">Lg Tech</h1>
             <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia, quam unde veniam magnam sequi voluptatibus accusamus reprehenderit modi itaque.</p>
         </div>

        </div>
        </div>

        <Footer/>

    </div>

}

export default View