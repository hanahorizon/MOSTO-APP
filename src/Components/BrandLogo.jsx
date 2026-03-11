import Image from "next/image";
import React from "react";

const BrandLogo = () => {
  return (
    <section className="relative -mt-18 px-10">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl py-12 px-12 text-center overflow-hidden ">

        <h2 className="text-2xl font-semibold text-[#3b4a8b] mb-10">
          More than 1,200,000 creative people use it
        </h2>

        <div className="overflow-hidden">
          <div className="flex gap-16 marquee items-center justify-center opacity-70">

            <Image src="/Images/one.webp" alt="one" width={120} height={40}/>
            <Image src="/Images/two.webp" alt="two" width={120} height={40}/>
            <Image src="/Images/three.webp" alt="three" width={120} height={40}/>
            <Image src="/Images/four.webp" alt="four" width={120} height={40}/>
            <Image src="/Images/five.webp" alt="five" width={120} height={40}/>


            <Image src="/Images/one.webp" alt="one" width={120} height={40}/>
            <Image src="/Images/two.webp" alt="two" width={120} height={40}/>
            <Image src="/Images/three.webp" alt="three" width={120} height={40}/>
            <Image src="/Images/four.webp" alt="four" width={120} height={40}/>
            <Image src="/Images/five.webp" alt="five" width={120} height={40}/>

          </div>
        </div>

      </div>
    </section>
  );
};

export default BrandLogo;