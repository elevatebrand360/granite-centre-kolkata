import { useState } from "react";
import { ArrowRight, Layers, Gem, Mountain, Grid3x3 } from "lucide-react";

export default function ProductCategories() {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = [
    {
      id: "granite",
      name: "Granite",
      description:
        "Premium black granite and colored granite with exceptional durability and elegance",
      subcategories: [
        "Black Galaxy",
        "Absolute Black",
        "Red Dragon",
        "Forest Green",
      ],
      image:
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
      icon: Mountain,
      color: "#1A1A1A",
    },
    {
      id: "quartz",
      name: "Quartz",
      description:
        "Engineered quartz surfaces including Calacatta Costta and Imperial Black varieties",
      subcategories: [
        "Calacatta Costta",
        "Imperial Black",
        "Pure White",
        "Veined Quartz",
      ],
      image:
        "https://images.unsplash.com/photo-1617104678875-e8f37d6d4f2b?auto=format&fit=crop&w=800&q=80",
      icon: Gem,
      color: "#D4AF37",
    },
    {
      id: "marble",
      name: "Marble",
      description:
        "Luxurious natural marble with timeless beauty and sophisticated veining patterns",
      subcategories: [
        "Carrara White",
        "Calacatta Gold",
        "Statuario Venato",
        "Emperador Dark",
      ],
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=800&q=80",
      icon: Layers,
      color: "#8B7355",
    },
    {
      id: "tiles",
      name: "Designer Tiles",
      description:
        "Innovative designer tiles and flooring solutions for modern architectural needs",
      subcategories: [
        "Moroccan Mosaic",
        "Large Porcelain",
        "Textured Ceramic",
        "Natural Stone",
      ],
      image:
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
      icon: Grid3x3,
      color: "#6B7280",
    },
  ];

  return (
    <section id="products" className="py-20 px-6 bg-[#F8F7F4]">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="mb-4">
            <span className="inline-block px-4 py-2 bg-[#D4AF37] bg-opacity-20 text-[#D4AF37] rounded-full text-sm font-medium border border-[#D4AF37] border-opacity-30">
              Product Categories
            </span>
          </div>

          <h2
            className="text-4xl md:text-5xl lg:text-6xl text-[#1A1A1A] mb-6 leading-tight"
            style={{
              fontFamily: "Playfair Display, serif",
              fontWeight: "700",
            }}
          >
            Explore Our <span className="text-[#D4AF37] italic">Signature</span>
            <br />
            Collections
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            From premium granite to exquisite marble, discover our comprehensive
            range of natural stones and designer tiles for every architectural
            vision.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon;
            const isHovered = hoveredCategory === category.id;

            return (
              <div
                key={category.id}
                className="group relative bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                  {/* Image Section */}
                  <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className={`w-full h-full object-cover transition-all duration-700 ${
                        isHovered ? "scale-110" : "scale-100"
                      }`}
                    />

                    {/* Overlay */}
                    <div
                      className={`absolute inset-0 bg-black transition-opacity duration-300 ${
                        isHovered ? "opacity-30" : "opacity-10"
                      }`}
                    />

                    {/* Category Icon */}
                    <div className="absolute top-6 left-6">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white border-opacity-20"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        <IconComponent size={24} className="text-white" />
                      </div>
                    </div>

                    {/* Hover Arrow */}
                    <div
                      className={`absolute bottom-6 right-6 transition-all duration-300 ${
                        isHovered
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 translate-x-4"
                      }`}
                    >
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <ArrowRight size={20} className="text-black" />
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8 flex flex-col justify-center">
                    <h3
                      className="text-2xl lg:text-3xl font-bold mb-4 group-hover:text-[#D4AF37] transition-colors duration-300"
                      style={{ color: category.color }}
                    >
                      {category.name}
                    </h3>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {category.description}
                    </p>

                    {/* Subcategories */}
                    <div className="space-y-2 mb-6">
                      <h4 className="text-sm font-semibold text-gray-800 mb-3">
                        Available Collections:
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {category.subcategories.map((sub, index) => (
                          <div
                            key={index}
                            className="text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-gray-100"
                          >
                            {sub}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Explore Button */}
                    <button className="self-start inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-gray-300 text-gray-700 font-semibold rounded-xl transition-all duration-300 group-hover:border-[#D4AF37] group-hover:text-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2">
                      <span>Explore Collection</span>
                      <ArrowRight
                        size={16}
                        className={`transition-transform duration-200 ${
                          isHovered ? "translate-x-1" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white rounded-3xl p-12 shadow-lg">
          <h3 className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] mb-4">
            Need Help Choosing the Perfect Stone?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our stone experts are here to guide you through our extensive
            collection and help you find the perfect match for your project
            requirements and design vision.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black font-semibold text-lg rounded-xl transition-all duration-300 transform hover:scale-105">
              <span>Consult Our Experts</span>
              <ArrowRight size={20} />
            </button>

            <button className="inline-flex items-center gap-3 px-8 py-4 border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white font-semibold text-lg rounded-xl transition-all duration-300">
              <span>Download Catalog</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
