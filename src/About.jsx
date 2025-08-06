import Footer from "./component/footer"
import Hero from "./component/hero"




function About(){
    return <div>

        <Hero/>
        <div className=" w-full  h-[600px] mb-10">
        <div className="w-[500px] h-[400px] text-center ml-10 mt-5 ">
            <h1 className="text-3xl font-semibold">About Me</h1>
            <p className="text-xl ">Hello! 👋 I’m Zahra, a passionate and creative Frontend Developer with a strong focus on crafting clean, user-friendly, and responsive web experiences. I specialize in turning design concepts into beautiful, interactive, and performant websites and applications.</p>
            <h1  className="text-3xl font-semibold mt-2">🧠 What I Do</h1>
            <p>With a keen eye for detail and a deep understanding of HTML, CSS, JavaScript, and modern frontend frameworks, I bring digital ideas to life. My goal is to create intuitive interfaces that not only look great but also provide exceptional user experiences.</p>
            <h1  className="text-3xl font-semibold mt-2">💼 My Skills</h1>
            <div className="flex mt-2">
            <button className="w-[10px] h-[10px] bg-black rounded-full"></button>
            <p>Languages: HTML5, CSS3, JavaScript (ES6+), TypeScript</p>
        </div>
            <div className="flex mt-2">
            <button className="w-[10px] h-[10px] bg-black rounded-full"></button>
            <p>Frameworks & Libraries: React.js,  Tailwind CSS</p>
        </div>
            <div className="flex mt-2">
            <button className="w-[10px] h-[10px] bg-black rounded-full"></button>
            <p>Tools: Git, GitHub,  VS Code</p>
        </div>
        </div>
          </div>
           
       <Footer/>
   </div>
  
}
export default About


