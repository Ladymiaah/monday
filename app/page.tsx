import { Asterisk, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className=" bg-[#111111] text-[#fdfdfd] px-6 lg:px-24 sm:px-8 md:px-12 py-6 lg:py-12">
      <main className="text-center">
        <h1 className="text-3xl sm:text-6xl ">
          Scale with enterprise <br/> 
          grade security 
          </h1>
          <p className="text-sm mt-2 text-[#b2b2b2]">Connect work to goals and automate workflow with AI as your teammate</p>
            <div className="flex justify-center mt-8  gap-4">
              <button className="bg-[#ffffff] text-[#1d1d1d] py-2 px-4 rounded-full ">Get Started</button>
              <button className="bg-[#232323] flex py-2 px-4 rounded-full items-center gap-3 ">
                Try For Free
                <ChevronRight size={18}/>
                </button>
            </div>
            <span className="flex justify-center items-center mt-4">
              <Asterisk size={20}/>
              <p className="text-[#909090] text-xs ">No credit card required. Free for one month</p>
            </span>
             <Image src="/Hero img.png" alt="Hero img" width={1400} height={600} className="rounded-lg mx-auto" /> 
             <Image src="/Footer img.png" alt="Hero img" width={1400} height={300} className="rounded-lg mx-auto" />  
      </main>
      </div>
  );
}