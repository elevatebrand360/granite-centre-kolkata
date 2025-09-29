import { useState } from "react";
import { Star, ArrowRight, Eye } from "lucide-react";

export default function FeaturedProducts() {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const featuredProducts = [
    {
      id: 1,
      name: "Black Galaxy Granite",
      category: "Premium Granite",
      image:
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
      description:
        "Stunning black granite with golden specks, perfect for luxury kitchen countertops and flooring.",
      rating: 5,
      isNew: true,
    },
    {
      id: 2,
      name: "Calacatta Costta Quartz",
      category: "Premium Quartz",
      image:
        "https://images.unsplash.com/photo-1617104678875-e8f37d6d4f2b?auto=format&fit=crop&w=800&q=80",
      description:
        "Elegant white quartz with dramatic veining inspired by Italian Calacatta marble.",
      rating: 5,
      isNew: false,
    },
    {
      id: 3,
      name: "Carrara White Marble",
      category: "Italian Marble",
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=800&q=80",
      description:
        "Timeless Carrara marble with distinctive gray veining for sophisticated interiors.",
      rating: 5,
      isNew: false,
    },
    {
      id: 4,
      name: "Designer Mosaic Tiles",
      category: "Designer Tiles",
      image:
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
      description:
        "Handcrafted mosaic tiles with intricate patterns for accent walls and backsplashes.",
      rating: 5,
      isNew: true,
    },
  ];

  return (
    <section className="py-20 px-6 bg-[#F8F7F4]">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="mb-4">
            <span className="inline-block px-4 py-2 bg-[#0E6AA8] bg-opacity-20 text-[#0E6AA8] rounded-full text-sm font-medium border border-[#0E6AA8] border-opacity-30">
              Featured Collection
            </span>
          </div>

          <h2
            className="text-4xl md:text-5xl lg:text-6xl text-[#1A1A1A] mb-6 leading-tight"
            style={{
              fontFamily: "Playfair Display, serif",
              fontWeight: "700",
            }}
          >
            Our <span className="text-[#C0392B] italic">Premium</span>
            <br />
            Stone Collection
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover our handpicked selection of the finest granite, marble,
            quartz, and designer tiles that transform ordinary spaces into
            extraordinary experiences.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-black transition-opacity duration-300 ${
                    hoveredProduct === product.id ? "opacity-40" : "opacity-0"
                  }`}
                />

                {/* Hover Actions */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                    hoveredProduct === product.id
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95"
                  }`}
                >
                  <button className="flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl transition-all duration-200 hover:bg-[#0E6AA8] hover:text-white transform hover:scale-105">
                    <Eye size={18} />
                    <span>View Details</span>
                  </button>
                </div>

                {/* New Badge */}
                {product.isNew && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#C0392B] text-white px-3 py-1 rounded-full text-xs font-bold">
                      NEW
                    </span>
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="mb-3">
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2 group-hover:text-[#0E6AA8] transition-colors duration-200">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Rating */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(product.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-[#C0392B] text-[#C0392B]"
                      />
                    ))}
                    <span className="text-sm text-gray-500 ml-2">
                      Premium Quality
                    </span>
                  </div>

                  <ArrowRight
                    size={18}
                    className={`text-[#0E6AA8] transition-transform duration-200 ${
                      hoveredProduct === product.id ? "translate-x-1" : ""
                    }`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#C0392B] to-[#0E6AA8] hover:from-[#0E6AA8] hover:to-[#C0392B] text-white font-semibold text-lg rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#0E6AA8] focus:ring-offset-2">
            <span>View All Products</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
