import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All" },
    { id: "granite", name: "Granite (4)" },
    { id: "marble", name: "Marble (4)" },
    { id: "quartz", name: "Quartz (4)" },
    { id: "tiles", name: "Tiles (4)" },
  ];

  const galleryImages = [
    // Granite (4)
    {
      id: 1,
      src: "https://source.unsplash.com/1600x1600/?granite,countertop",
      title: "Black Galaxy Granite Countertop",
      category: "granite",
      description:
        "Premium Black Galaxy granite with golden specks used on a modern kitchen countertop.",
    },
    {
      id: 2,
      src: "https://source.unsplash.com/1600x1600/?granite,kitchen",
      title: "Granite Kitchen Island (Polished Finish)",
      category: "granite",
      description:
        "Polished granite island featuring rich black tones and subtle reflective finish.",
    },
    {
      id: 3,
      src: "https://source.unsplash.com/1600x1600/?granite,slab",
      title: "Granite Slab Detail (Galaxy Specks)",
      category: "granite",
      description:
        "Closeup slab view highlighting the signature galaxy specks of the stone.",
    },
    {
      id: 4,
      src: "https://source.unsplash.com/1600x1600/?granite,waterfall",
      title: "Granite Countertop with Waterfall Edge",
      category: "granite",
      description:
        "Contemporary kitchen featuring a waterfall edge granite surface for a premium look.",
    },

    // Marble (4)
    {
      id: 5,
      src: "https://source.unsplash.com/1600x1600/?marble,vanity",
      title: "Carrara Marble Vanity",
      category: "marble",
      description:
        "Classic Carrara marble vanity with elegant gray veining for refined bathrooms.",
    },
    {
      id: 6,
      src: "https://source.unsplash.com/1600x1600/?marble,bathroom",
      title: "Marble Shower Surround",
      category: "marble",
      description:
        "Luxurious marble wall cladding in a spa-inspired shower space.",
    },
    {
      id: 7,
      src: "https://source.unsplash.com/1600x1600/?marble,slab",
      title: "Marble Slab Closeup (Soft Veins)",
      category: "marble",
      description:
        "Soft, flowing veining pattern showcased on a premium marble slab.",
    },
    {
      id: 8,
      src: "https://source.unsplash.com/1600x1600/?marble,countertop",
      title: "Marble Countertop with Integrated Sink",
      category: "marble",
      description:
        "Seamless marble countertop with integrated sink for a clean, luxurious look.",
    },

    // Quartz (4)
    {
      id: 9,
      src: "https://source.unsplash.com/1600x1600/?quartz,island",
      title: "Calacatta Quartz Island",
      category: "quartz",
      description:
        "Dramatic veined Calacatta-inspired quartz used on a large kitchen island.",
    },
    {
      id: 10,
      src: "https://source.unsplash.com/1600x1600/?quartz,countertop",
      title: "Quartz Countertop (Matte Finish)",
      category: "quartz",
      description:
        "Matte finish quartz with subtle veining for a modern, low-gloss aesthetic.",
    },
    {
      id: 11,
      src: "https://source.unsplash.com/1600x1600/?quartz,slab",
      title: "Quartz Slab Veining Detail",
      category: "quartz",
      description:
        "Closeup of elegant quartz veining for a marble-like premium appearance.",
    },
    {
      id: 12,
      src: "https://source.unsplash.com/1600x1600/?quartz,backsplash",
      title: "Quartz Countertop with Backsplash",
      category: "quartz",
      description:
        "Coordinated quartz countertop and backsplash for a cohesive luxury look.",
    },

    // Tiles (4)
    {
      id: 13,
      src: "https://source.unsplash.com/1600x1600/?tiles,backsplash",
      title: "Designer Mosaic Tiles (Kitchen Backsplash)",
      category: "tiles",
      description:
        "Handcrafted mosaic tile backsplash adding texture and pattern to the kitchen.",
    },
    {
      id: 14,
      src: "https://source.unsplash.com/1600x1600/?tiles,flooring",
      title: "Porcelain Floor Tiles (Large Format)",
      category: "tiles",
      description:
        "Seamless large-format porcelain tiles used for expansive modern flooring.",
    },
    {
      id: 15,
      src: "https://source.unsplash.com/1600x1600/?mosaic,tiles",
      title: "Mosaic Accent Wall (Geometric Pattern)",
      category: "tiles",
      description:
        "Geometric mosaic tile feature wall creating a bold visual focal point.",
    },
    {
      id: 16,
      src: "https://source.unsplash.com/1600x1600/?porcelain,tiles",
      title: "Porcelain Tiles (Matte Finish)",
      category: "tiles",
      description:
        "Matte porcelain floor tiles offering slip resistance and a contemporary look.",
    },
  ];

  const filteredImages =
    selectedCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const currentIndex = filteredImages.findIndex(
      (img) => img.id === selectedImage.id,
    );
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = filteredImages.findIndex(
      (img) => img.id === selectedImage.id,
    );
    const prevIndex =
      (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[prevIndex]);
  };

  return (
    <>
      <section id="gallery" className="py-20 px-6 bg-white">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-[#0E6AA8] bg-opacity-20 text-[#0E6AA8] rounded-full text-sm font-medium border border-[#0E6AA8] border-opacity-30">
                Project Gallery
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl lg:text-6xl text-[#1A1A1A] mb-6 leading-tight"
              style={{
                fontFamily: "Playfair Display, serif",
                fontWeight: "700",
              }}
            >
              Our <span className="text-[#C0392B] italic">Stunning</span>
              <br />
              Installations
            </h2>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Explore our portfolio of completed projects showcasing the beauty
              and craftsmanship of our premium stone installations across
              Kolkata.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-[#0E6AA8] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="group relative aspect-square bg-gray-100 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                onClick={() => openLightbox(image)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-60 transition-opacity duration-300" />

                {/* Hover Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-white font-semibold text-lg mb-2">
                    {image.title}
                  </h3>
                  <p className="text-gray-200 text-sm line-clamp-2">
                    {image.description}
                  </p>

                  <div className="absolute top-6 right-6">
                    <div className="w-10 h-10 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Maximize2 size={16} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1A1A] hover:bg-[#2D2D2D] text-white font-semibold text-lg rounded-xl transition-all duration-300">
              View Complete Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-200"
            >
              <X size={32} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 bg-black bg-opacity-50 rounded-full p-2"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 bg-black bg-opacity-50 rounded-full p-2"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />

            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white p-6 rounded-b-lg">
              <h3 className="text-xl font-semibold mb-2">
                {selectedImage.title}
              </h3>
              <p className="text-gray-200">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
