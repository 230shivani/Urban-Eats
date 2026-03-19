import React from "react";
import bgImage4 from "../../assets/bg_4.jpg";
import bgImage5 from "../../assets/bg_5.jpg";
import bgImage6 from "../../assets/bg_6.jpg";
import bg5 from "../../assets/bg_5.jpg";
import CountUp from "react-countup";

const AboutHighlights: React.FC = () => {
  return (
    <>
      {/* Image + Text Section */}
      <section
        className="ftco-section testimony-section relative bg-cover bg-center py-12 md:py-20"
        style={{ backgroundImage: `url(${bg5})` }}
      >
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Left Images */}
            <div className="flex w-full md:w-1/2 gap-4 p-4">
              <div
                className="w-1/2 h-60 md:h-80 bg-cover bg-center rounded-2xl"
                style={{ backgroundImage: `url(${bgImage6})` }}
              />
              <div
                className="w-1/2 h-60 md:h-80 bg-cover bg-center rounded-2xl"
                style={{ backgroundImage: `url(${bgImage4})` }}
              />
            </div>

            {/* Right Content */}
            <div className="w-full md:w-1/2 flex items-center p-6 md:p-10">
              <div>
                <span className="block text-sm uppercase tracking-wide text-red-500">
                  Our Secret
                </span>
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                  Perfect Ingredients, Perfect Taste
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  At{" "}
                  <span className="font-semibold text-gray-800">Meal24*7</span>,
                  every dish begins with the finest handpicked ingredients. From
                  farm-fresh vegetables to aromatic spices, we blend tradition
                  with  to bring you flavors that feel both comforting
                  and unique. Our chefs craft each recipe with care, ensuring
                  every bite tells a story of passion, quality, and
                  authenticity.
                </p>
                <a
                  href="#"
                  className="inline-block font-medium px-6 py-3 rounded-lg shadow-md transition duration-300 ease-in-out"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counter Section */}
      <section
        className="relative py-20 bg-cover bg-center bg-fixed text-white"
        style={{ backgroundImage: `url(${bgImage5})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: 100, label: "Tasty Dishes" },
              { number: 4000, label: "Dishes Served" },
              { number: 10, label: "Restaurants" },
              { number: 10000, label: "Happy Customers" },
            ].map((item, index) => (
              <div key={index} className="p-4">
                <strong className="block text-3xl md:text-4xl font-bold text-red-400">
                  <CountUp end={item.number} duration={2} separator=","></CountUp>+
                </strong>
                <span className="block mt-2 text-base md:text-lg">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutHighlights;
