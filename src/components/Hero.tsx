import Image from "next/image";
import Navbar from "./Navbar";
import { HiOutlineIdentification } from "react-icons/hi";
import { HiOutlinePhone } from "react-icons/hi";
import { HiOutlineMail } from "react-icons/hi";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }
  return (
  <div className="border-2 border-black min-h-screen p-3 sm:p-2 bg-gradient-to-br from-yellow-500 to-black">
      <section id ="home"> 
      <div className="flex flex-col md:flex-row gap-4 items-stretch">
        <div className="border-2 bg-black rounded-2xl flex-1 min-h-[100px] max-h-[200px] md:max-h-none md:w-1/6 hidden md:block">
          <div className="border-2 bg-gradient-to-br from-yellow-300 to-black mt-40 h-80 rounded-2xl"></div>
        </div>
        <div className="relative bg-gradient-to-br from-black to-blue-400 flex-1 flex justify-center items-center text-center min-h-[300px] md:min-h-[400px] border-2 border-black p-4 md:p-12 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-[url('/space.png')] bg-cover bg-center opacity-30"></div>
          <div className="relative flex flex-col gap-5 w-full max-w-xl mx-auto">
            <h1 className="bg-black px-4 py-2 rounded-3xl mt-8 md:mt-20 text-yellow-500 text-2xl md:text-4xl font-bold shadow-lg">Hi ! Welcome to my Portfolio..</h1>
            <Image src="/DSC_9732_a-removebg-preview.png" height={200} width={200} alt="purwadhika" className="w-32 h-32 md:w-60 md:h-60 rounded-2xl mt-6 md:mt-10 mx-auto" />
            <p className="bg-black rounded-3xl bg-gradient-to-br text-yellow-300 mt-6 md:mt-10 text-base md:text-lg font-bold shadow-lg">Follow my journey as I take you through my web and software engineering entourage and put the pieces together</p>
          </div>
        </div>
        <div className="border-2 bg-black rounded-2xl flex-1 min-h-[100px] max-h-[200px] md:max-h-none md:w-1/6 hidden md:block">
          <div className="border-2 bg-gradient-to-br from-yellow-300 to-black mt-40 h-80 rounded-2xl"></div>
        </div>
      </div>
      </section>
      <div className="flex flex-col md:flex-row gap-4 p-3 md:p-5 mt-10 md:mt-20">
        <div className="bg-[url('/green.avif')] bg-cover bg-center flex-1 rounded-2xl min-h-[200px] md:min-h-[400px] flex items-center justify-center">
          <div className="border-2 rounded-2xl w-full h-full border-black flex items-center justify-center p-2 md:p-6">
            <img src="realduann-removebg-preview.png" alt="realduann-removebg-preview" className="w-94 h-94 md:w-60 md:h-60 object-contain" />
          </div>
        </div>
        <div className="flex flex-col flex-1 gap-4 min-h-[200px] md:min-h-[400px]">
          <div className="border-2 rounded-2xl border-black flex-1 min-h-[200px]">
            <div className="bg-gradient-to-br from-black to-blue-400 rounded-2xl p-4 md:p-5 w-full h-full flex flex-col">
              <section id="about">
                <h1 className="text-2xl md:text-5xl font-bold text-yellow-400">About me</h1>
              </section>
              <div className="flex flex-col gap-2 mt-4 md:mt-10">
                <p className="bg-black rounded-3xl text-base md:text-lg text-yellow-400 mt-4 md:mt-10">Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.</p>
                <p className="bg-black rounded-3xl text-base md:text-lg text-yellow-400 mt-4 md:mt-10">Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    
      <div className="flex flex-col rounded-4xl bg-black mt-5 mb-10 p-3">
        <h1 className="text-2xl md:text-4xl bg-gradient-to-br from-yellow-400 to-black bg-clip-text text-transparent font-bold text-center mb-4">Core Skills</h1>
        <div className="rounded-4xl flex flex-col md:flex-row justify-center items-center gap-4 bg-gradient-to-br from-black to-blue-400 border-2 border-black py-6 px-2">
          <div className="bg-black flex flex-col rounded-2xl justify-center items-center w-full md:w-auto gap-4 p-4">
            <div className="flex flex-wrap justify-center gap-4 mb-2">
              <img src="react1.png" alt="react1" className="rounded-2xl h-20 w-20 md:h-40 md:w-40 object-contain" />
              <img src="typescript.png" alt="typescript" className="h-20 w-20 md:h-40 md:w-40 rounded-2xl object-contain" />
              <img src="javascript.png" alt="javascript" className="h-20 w-20 md:h-40 md:w-40 rounded-2xl object-contain" />
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <img src="tailwind.png" alt="tailwind" className="rounded-2xl h-20 w-20 md:h-40 md:w-40 object-contain" />
              <img src="chackraui.png" alt="chakraui" className="h-20 w-20 md:h-40 md:w-40 rounded-2xl object-contain" />
              <img src="backendless.png" alt="backendless" className="h-20 w-20 md:h-40 md:w-40 rounded-2xl object-contain" />
              <img src="formik.png" alt="formik" className="h-20 w-20 md:h-40 md:w-40 rounded-2xl object-contain" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col mt-10 md:mt-20 rounded-4xl border-2 border-black bg-black p-3">
        <h1 className="text-2xl md:text-4xl bg-gradient-to-br from-yellow-400 to-black bg-clip-text text-transparent font-bold text-center mb-4">Key Values</h1>
        <div className="relative rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-[url('/desert.avif')] bg-cover bg-center opacity-20"></div>
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 bg-gradient-to-br from-black to-blue-400 rounded-2xl p-4">
            <div className="flex flex-col gap-4">
              <div className="border-2 rounded-2xl p-4 border-black bg-gradient-to-br from-yellow-400 to-black w-full">
                <h1 className="text-lg md:text-xl text-black">Team Work</h1>
                <p className="text-sm md:text-base text-black">Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.</p>
              </div>
              <div className="border-2 rounded-2xl p-4 border-black bg-gradient-to-br from-yellow-400 to-black w-full">
                <h1 className="text-lg md:text-xl text-black">Leadership</h1>
                <p className="text-sm md:text-base text-black">Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.</p>
              </div>
              <div className="border-2 rounded-2xl p-4 border-black bg-gradient-to-br from-yellow-400 to-black w-full">
                <h1 className="text-lg md:text-xl text-black">Technical Skills</h1>
                <p className="text-sm md:text-base text-black">Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.</p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="border-2 rounded-2xl p-4 border-black bg-gradient-to-br from-yellow-400 to-black w-full">
                <h1 className="text-lg md:text-xl text-black">Communication Skills</h1>
                <p className="text-sm md:text-base text-black">Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.</p>
              </div>
              <div className="border-2 rounded-2xl p-4 border-black bg-gradient-to-br from-yellow-400 to-black w-full">
                <h1 className="text-lg md:text-xl text-black">Creativity</h1>
                <p className="text-sm md:text-base text-black">Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.</p>
              </div>
              <div className="border-2 rounded-2xl p-4 border-black bg-gradient-to-br from-yellow-400 to-black w-full">
                <h1 className="text-lg md:text-xl text-black">Planning Skills</h1>
                <p className="text-sm md:text-base text-black">Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col mt-10 rounded-2xl border-2 border-black bg-black p-3">
        <div className="bg-black text-2xl md:text-4xl bg-gradient-to-br from-yellow-400 to-black bg-clip-text text-transparent font-bold text-center mb-4">Skill Section</div>
        <div className="bg-gradient-to-br mb-10 from-yellow-500 to-black rounded-2xl p-4">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex flex-col gap-4 flex-1">
              <div className="border-yellow-500 border-2 rounded-2xl p-4 text-center">
                <div className="text-lg md:text-2xl font-bold bg-gradient-to-br from-yellow-400 to-black bg-clip-text text-transparent mb-2">Front End Skills</div>
                <p className="text-black">Technologies like HTML, CSS, JavaScript, React, Angular, etc</p>
              </div>
              <div className="border-yellow-500 border-2 rounded-2xl p-4 text-center">
                <div className="text-lg md:text-2xl font-bold bg-gradient-to-br from-yellow-400 to-black bg-clip-text text-transparent mb-2">Back End Skills</div>
                <p className="text-black">Technologies like NodeJS, ExpressJS, etc</p>
              </div>
              <div className="border-yellow-500 border-2 rounded-2xl p-4 text-center">
                <div className="text-lg md:text-2xl font-bold bg-gradient-to-br from-yellow-400 to-black bg-clip-text text-transparent mb-2">Dev Ops & Tools</div>
                <p className="text-black">Technologies like Docker, etc</p>
              </div>
            </div>
          </div>
        </div>
      </div>
     
      
       
          
      <div className="flex flex-col border-2 border-black min-h-[300px] md:min-h-[500px] bg-black mt-10 p-3">
        <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-br from-yellow-400 to-black bg-clip-text text-transparent text-center mb-4">Portfolio</h1>
        <div className="flex flex-wrap gap-4 justify-center items-center bg-gradient-to-br from-red-500 to-black rounded-2xl p-4">
          {[
            { src: '/office.webp', label: 'Working for PT.Galore Anugrah' },
            { src: '/office2.jpg', label: 'Working for PT.Proca Intera' },
            { src: '/office3.jpg', label: 'Working for PT.Surya Mandiri' },
            { src: '/office4.jpg', label: 'Built IT Infrastructure for Gojek' },
            { src: '/office5.jpg', label: 'Working as a lead tech in BCA' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center p-3 w-40 md:w-60">
              <img src={item.src} className="w-32 h-32 md:w-60 md:h-60 rounded-4xl object-cover mb-2" />
              <div className="border bg-gradient-to-br from-yellow-500 to-black h-10 flex items-center justify-center w-full rounded-xl">
                <p className="text-xs md:text-base text-black text-center px-2">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col mt-10 border-2 bg-black border-black rounded-2xl p-3">
        <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-br from-yellow-400 to-black bg-clip-text text-transparent text-center mb-4">Testimonials</h1>
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center bg-gradient-to-br from-black to-blue-400 border-2 border-black rounded-2xl p-4">
          {[
            { src: '/office4.jpg', name: 'Melina Sutanto', title: 'CEO at Google' },
            { src: '/office3.jpg', name: 'Medyantoro Bunarwan', title: 'CEO at Microsoft' },
            { src: '/office2.jpg', name: 'Mark Zuckerburg', title: 'CEO at Meta' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center w-full md:w-1/3 p-3">
              <img src={item.src} className="w-32 h-32 md:w-60 md:h-60 rounded-4xl object-cover mb-2" />
              <h1 className="text-lg md:text-2xl font-bold text-black text-center">{item.name}</h1>
              <h2 className="text-base md:text-xl font-bold text-black text-center mb-2">{item.title}</h2>
              <div className="border-2 rounded-3xl bg-gradient-to-br from-yellow-300 to-black border-black m-2 p-4 w-full">
                <h1 className="text-xs md:text-base text-black text-center">lorem ipsum</h1>
                <p className="text-xs md:text-base text-black text-center mt-2">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      

    <section id="contact">
      <div className="flex flex-col border-2 mb-10 w-full border-black bg-gradient-to-br from-blue-500 to-black p-6 rounded-2xl mt-10">
        <div className="bg-gradient-to-br from-yellow-500 to-black mx-auto mb-8 items-center border-2 w-32 h-32 md:w-60 md:h-60 rounded-full border-black flex flex-col justify-center">
          <div className="flex flex-col gap-4 items-center justify-center h-full">
            <HiOutlineIdentification className="text-2xl md:text-4xl text-black" />
            <HiOutlinePhone className="text-2xl md:text-4xl text-black" />
            <HiOutlineMail className="text-2xl md:text-4xl text-black" />
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-lg md:text-2xl text-black font-bold">Contact</h1>
          <h2 className="text-base md:text-lg text-black">Email</h2>
          <button className="ml-0 px-4 py-2 bg-yellow-500 text-black rounded-lg font-semibold">Send Message</button>
        </div>
      </div>
    </section>
    </div>
  
    
   
  );
};

export default Hero;
