"use client";

import Image from "next/image";

const Banner = () => {
  return (
    <section className="w-full bg-[linear-gradient(123deg,#EAEEFF_0%,#FDE3FF_25%,#FFE7FF_83%,#E5F0FF_100%)] py-16 px-6 md:px-10 min-h-screen overflow-hidden">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-16">


        <div className="md:px-6">

          <h3
            className="text-base md:text-xl font-semibold text-blue-700"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Security - Privacy - User friendly
          </h3>

          <h1
            className="text-4xl md:text-6xl font-bold text-[#1F2A5A] leading-tight mt-3"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            One App, All <br className="hidden md:block" />
            Things Money
          </h1>

          <p
            className="mt-6 text-base md:text-lg text-gray-600 max-w-md"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            From easy money management, crypto investments and trade.
            Open your Mosto account.
          </p>


          <div className="flex flex-wrap gap-4 mt-8">

            <Image
              src="/Images/app-store.webp"
              alt="App Store"
              width={160}
              height={60}
              priority
              className="object-contain"
            />

            <Image
              src="/Images/play-store.webp"
              alt="Google Play"
              width={160}
              height={60}
              className="object-contain"
            />

          </div>

          <div
            className="flex gap-10 mt-12 flex-wrap"
            data-aos="fade-up"
            data-aos-delay="300"
          >

            <div>
              <h3 className="text-3xl md:text-5xl font-bold text-[#1F2A5A]">
                4.5/5
              </h3>
              <div className="text-orange-400 text-lg md:text-xl mt-1">
                ★★★★★
              </div>
              <p className="text-gray-500 text-sm mt-1">
                On the iOS App Store
              </p>
            </div>

            <div>
              <h3 className="text-3xl md:text-5xl font-bold text-[#1F2A5A]">
                4.5/5
              </h3>
              <div className="text-orange-400 text-lg md:text-xl mt-1">
                ★★★★★
              </div>
              <p className="text-gray-500 text-sm mt-1">
                On the Google Play Store
              </p>
            </div>

          </div>
        </div>


        <div className="hidden md:flex relative justify-center items-center">

          <Image
            src="/Images/circle.webp"
            alt="background circle"
            width={500}
            height={500}
            className="absolute -top-28 -right-20 object-contain"
            data-aos="fade-left"
            data-aos-delay="200"
          />

          <Image
            src="/Images/mockup.webp"
            alt="App Preview"
            width={480}
            height={420}
            priority
            className="relative object-contain"
            data-aos="fade-left"
            data-aos-delay="250"
          />

        </div>

      </div>
    </section>
  );
};

export default Banner;