import logo from "../headerimages/logo.png"


function Footer(){
    return <div>
         <div className="w-full h-[400px] bg-green-950 mt-10 ">
            <img className="w-[100px} h-[100px]" src={logo} alt="" />
           {/* <h1 className="text-3xl text-white ml-3 font-semibold mr-10"> Portofolio</h1> */}
           <div className="text-white text-center">
      <h2 className="text-2xl font-semibold">Contact Me</h2>
      <p className=" mt-2 p-2" >Call:(+252618252633)</p>
      <p className=" mt-2 p-2">Email:Zahraibraahim01@gmail.com</p>
    <p className=" mt-2 p-2">Location:General Daud Road</p>
    
    </div>

      <div className="flex justify-around text-3xl text-white">
          <a href="https://wa.link/f5ji3p"><i class="fa-brands fa-whatsapp"></i></a>
           <a href="http://Zahraibraahim01@gmail.com"> <i class="fa-solid fa-envelope"></i></a>
            <i class="fa-brands fa-github"></i>
            </div>
        </div>


    </div>
}
export default Footer