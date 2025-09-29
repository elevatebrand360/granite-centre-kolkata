import { useState, useEffect } from "react";
import { Play, Star, ArrowRight } from "lucide-react";

export default function Hero() {
  const [animationVisible, setAnimationVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 50%, #1A1A1A 100%)",
        }}
      >
        {/* Background Pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C0392B' fill-opacity='0.35'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div className="text-center lg:text-left">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-[#0E6AA8] bg-opacity-20 text-[#0E6AA8] rounded-full text-sm font-medium border border-[#0E6AA8] border-opacity-30">
                  Premium Stone Specialists
                </span>
              </div>

              <h1
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight text-white mb-6"
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontWeight: "700",
                  letterSpacing: "-0.02em",
                }}
              >
                Premium <span className="text-[#C0392B] italic">Granite</span>,
                <br />
                Marble & Tiles
                <br />
                <span className="text-2xl md:text-3xl lg:text-4xl text-gray-300 font-normal">
                  in Kolkata
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Transform your spaces with our exquisite collection of premium
                granite, marble, and designer tiles. Experience luxury
                craftsmanship that defines elegance.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="group flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#C0392B] to-[#0E6AA8] hover:from-[#0E6AA8] hover:to-[#C0392B] text-white font-semibold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#0E6AA8] focus:ring-offset-2 focus:ring-offset-[#1A1A1A]">
                  <span>Visit Our Showroom</span>
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  />
                </button>

                <button className="group flex items-center justify-center gap-3 px-8 py-4 bg-white bg-opacity-10 hover:bg-opacity-20 text-white border-2 border-[#0E6AA8] border-opacity-50 hover:border-opacity-80 font-semibold text-lg rounded-xl transition-all duration-300 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-[#0E6AA8] focus:ring-offset-2 focus:ring-offset-[#1A1A1A]">
                  <Play
                    size={20}
                    className="group-hover:scale-110 transition-transform duration-200"
                  />
                  <span>View Gallery</span>
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-600">
                <div className="text-center lg:text-left">
                  <div className="text-2xl lg:text-3xl font-bold text-[#C0392B] mb-1">
                    15+
                  </div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl lg:text-3xl font-bold text-[#C0392B] mb-1">
                    1000+
                  </div>
                  <div className="text-sm text-gray-400">Happy Customers</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl lg:text-3xl font-bold text-[#C0392B] mb-1">
                    500+
                  </div>
                  <div className="text-sm text-gray-400">Premium Products</div>
                </div>
              </div>
            </div>

            {/* Right Column - Showcase */}
            <div className="relative">
              <div className="relative">
                {/* Main Product Showcase */}
                <div
                  className={`relative rounded-3xl overflow-hidden transition-all duration-700 ${
                    animationVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{
                    background: "linear-gradient(145deg, #2A2A2A, #1A1A1A)",
                    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  <div className="aspect-[4/5] relative">
                    <img
                      src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80"
                      alt="Premium Black Granite Countertop"
                      className="w-full h-full object-cover"
                    />

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

                    {/* Product Label */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-4 border border-white border-opacity-20">
                        <h3 className="text-white font-semibold text-lg mb-1">
                          Black Galaxy Granite
                        </h3>
                        <p className="text-gray-300 text-sm">
                          Premium Collection
                        </p>
                        <div className="flex items-center mt-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className="fill-[#D4AF37] text-[#D4AF37]"
                            />
                          ))}
                          <span className="text-white text-sm ml-2">
                            Premium Quality
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Product Cards */}
                <div
                  className={`absolute -top-4 -right-4 transition-all duration-700 delay-200 ${
                    animationVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  <div className="bg-[#0E6AA8] text-white px-4 py-2 rounded-xl font-semibold text-sm whitespace-nowrap shadow-lg">
                    Calacatta Costta Quartz
                  </div>
                </div>

                <div
                  className={`absolute -bottom-4 -left-4 transition-all duration-700 delay-300 ${
                    animationVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  <div className="bg-[#C0392B] text-white px-4 py-2 rounded-xl font-semibold text-sm whitespace-nowrap shadow-lg">
                    Designer Marble Collection
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#0E6AA8] rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </section>
    </>
  );
}
