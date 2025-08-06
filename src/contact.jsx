import Footer from "./component/footer"
import Hero from "./component/hero"


function Contact(){
    return <>
    
    
       <Hero/>
        {/* <!-- contact form  --> */}
        <div className="">
     <div className="w-full  mt-20 px-[50px]   ">
        <div className="ml-20">
            <p className="text-blue-700 mt-5 text-3xl font-semibold "> Get in touch </p>
            <h1 className="text-[35px] text-violet-900 font-semibold"> Contact </h1>
        </div>
                 
            {/* <!-- left --> */}
            <div className="w-[500px] h-[400px] bg-blue-900  ">
                <div className="flex ">
                    <input className="w-[250px] bg-transparent border-b-2 border-b-white outline-none border-r-2 px-[10px] text-white  h-[70px]" type="text" placeholder="Enter Name"/>
                    <input className="w-[250px] bg-transparent border-b-2 border-b-white outline-none  px-[10px] text-white h-[70px]" type="text" placeholder="Enter Email"/>
                </div>
                <div>
                <input className="w-full bg-transparent border-b-2 border-b-white outline-none border-r-2 px-[10px] text-white  h-[70px]" type="text" placeholder="Enter Subject"/>
                <textarea className="w-full bg-transparent border-b-2 border-b-white outline-none border-r-2 px-[10px] text-white  h-[200px]" placeholder="ENter Message"></textarea>
                <button className="w-full bg-sky-500  text-white mt-[-6px] text-xl h-[80px]"> Submit</button>

            </div>
            </div>
            </div>
            
        
        {/* <!-- right --> */}
        <div className="grid grid-cols-2 gap-y-4 gap-x-7  w-[400px] items-center ml-20 mt-10">
            <div className="w-[200px] h-[200px] bg-sky-600 text-white px-4 pt-6">
                <i className="fa-solid fa-phone text-[35px]"></i>
                <h1> EMERGENCY </h1>
                <h1> (+252) 618-252633 </h1>
                <h1> (+252) 614140142 </h1>
            </div>
            <div className="w-[200px] h-[200px] bg-blue-600 text-white px-4 pt-6">
                <i className="fa-solid fa-location-dot text-[35px]"></i>
                <h1> LOCATION</h1>
                <h1> 123 KM4, HODAN DIS</h1>
                <h1> MOGADISHU,SOMALIA</h1>
            </div>
            <div className="w-[200px] h-[200px] bg-sky-600 text-white px-4 pt-6">
                <i className="fa-solid fa-envelope text-[35px]"></i>
                <h1> EMAIL </h1>
                <h1> Zahraibraahim01@gmail.com</h1>
                <h1> Zahraibraahim01@gmail.com</h1>
            </div>
            <div class="w-[200px] h-[200px] bg-blue-600 text-white px-4 pt-6">
                <i class="fa-regular fa-clock text-[35px]"></i>
                <h1> WORKING HOURS </h1>
                <h1> Sat-Wed 6:00-5:00</h1>
                <h1> Thursday Emergency only</h1>
            </div>
            <div className="flex justify-around text-3xl text-white">
            <a href="https://wa.link/xlaupw"><i class="fa-brands fa-whatsapp"></i></a>
            <i class="fa-solid fa-envelope"></i>
            <i class="fa-brands fa-github"></i>
            </div>
        </div>
        </div>

       <Footer/>
    
    </>
}
export default Contact