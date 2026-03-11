import Image from "next/image";

const CryptoSection = () => {
  return (
    <section className="py-28 bg-[#f7f8fc]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <div className="px-10">
          <p
            className="text-2xl font-semibold text-blue-700 mb-4"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Buy growing crypto right from your phone
          </p>

          <h2
            className="text-5xl font-bold text-[#1F2A5A] leading-tight"
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="1000"
          >
           A crypto wallet from the future
          </h2>

          <p className="mt-6 text-2xl text-gray-600 max-w-lg"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            Make day-to-day spending a breeze with all things money in one place
          </p>

          <div className="space-y-8 mt-12">
            <ul className="space-y-4">
              <li className="text-gray-600 text-xl font-bold">
                Lowest fees in market
              </li>
                <li className="text-gray-600 text-xl font-bold">
                Fast and secure transactions
              </li>
                <li className="text-gray-600 text-xl font-bold">
                Fast and secure transactions
              </li>
            </ul>
          </div>
        </div>

        <div className="hidden md:flex relative justify-center">
          <Image
            src="/Images/wallet.webp"
            alt="phone"
            width={800}
            height={600}

          />
        </div>

        
      </div>
    </section>
  );
};

export default CryptoSection;
