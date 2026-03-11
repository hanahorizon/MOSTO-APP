import Image from "next/image";

const Features = () => {
  return (
    <section className="py-20 md:py-28 bg-[#f7f8fc] overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20 items-center">


        <div className="hidden md:flex relative justify-center">
          <Image
            src="/Images/invest-illustration.webp"
            alt="phone"
            width={600}
            height={600}
            className="object-contain"
          />
        </div>


        <div>

          <p
            className="text-base md:text-lg font-semibold text-blue-700 mb-4"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Payments app for Everyday essentials
          </p>

          <h2
            className="text-3xl md:text-5xl font-bold text-[#1F2A5A] leading-tight"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Send, receive and invest money right from your phone
          </h2>

          <p
            className="mt-5 text-lg md:text-2xl text-gray-600 max-w-lg"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Make day-to-day spending a breeze with all things money in one place
          </p>


          <div className="space-y-6 md:space-y-8 mt-10 md:mt-12">
            <ul className="space-y-6 md:space-y-8">

              <li
                className="flex items-center gap-4"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <Image
                  src="/Images/built.webp"
                  alt="Built-in wallet"
                  width={56}
                  height={56}
                  className="rounded-2xl"
                />
                <span className="text-gray-600 text-lg md:text-xl font-bold">
                  Built-in digital wallet
                </span>
              </li>

              <li
                className="flex items-center gap-4"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <Image
                  src="/Images/payments.webp"
                  alt="Payments"
                  width={56}
                  height={56}
                  className="rounded-2xl"
                />
                <span className="text-gray-600 text-lg md:text-xl font-bold">
                  Send & Receive payments
                </span>
              </li>

              <li
                className="flex items-center gap-4"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <Image
                  src="/Images/reports.webp"
                  alt="Reports"
                  width={56}
                  height={56}
                  className="rounded-2xl"
                />
                <span className="text-gray-600 text-lg md:text-xl font-bold">
                  Monthly & weekly reports
                </span>
              </li>

              <li
                className="flex items-center gap-4"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <Image
                  src="/Images/cards.webp"
                  alt="Virtual cards"
                  width={56}
                  height={56}
                  className="rounded-2xl"
                />
                <span className="text-gray-600 text-lg md:text-xl font-bold">
                  Virtual credit cards
                </span>
              </li>

            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Features;