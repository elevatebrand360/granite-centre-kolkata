import { CheckCircle, Award, Users, Clock } from "lucide-react";

export default function About() {
  const achievements = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "Certified premium grade stones with international quality standards"
    },
    {
      icon: Users,
      title: "Expert Craftsmanship",
      description: "15+ years of experience in stone cutting and finishing"
    },
    {
      icon: CheckCircle,
      title: "Customer Satisfaction",
      description: "1000+ happy customers across Kolkata and West Bengal"
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "On-time delivery and professional installation services"
    }
  ];

  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Content */}
          <div>
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-[#D4AF37] bg-opacity-20 text-[#D4AF37] rounded-full text-sm font-medium border border-[#D4AF37] border-opacity-30">
                About Granite Centre
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl lg:text-6xl text-[#1A1A1A] mb-6 leading-tight"
              style={{
                fontFamily: "Playfair Display, serif",
                fontWeight: "700",
              }}
            >
              Crafting <span className="text-[#D4AF37] italic">Excellence</span>
              <br />
              Since 2009
            </h2>

            <div className="space-y-6 mb-8">
              <p className="text-lg text-gray-600 leading-relaxed">
                Located in the heart of Kolkata at Topsia Road, Granite Centre has been the premier 
                destination for luxury stone solutions for over 15 years. We specialize in sourcing 
                and supplying the finest granite, marble, quartz, and designer tiles from around the world.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Our commitment to excellence, combined with our deep understanding of stone characteristics 
                and customer needs, has made us the trusted choice for architects, interior designers, 
                and homeowners across West Bengal.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#D4AF37] bg-opacity-10 rounded-xl flex items-center justify-center">
                      <IconComponent size={24} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A1A1A] mb-1">{achievement.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{achievement.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black font-semibold rounded-xl transition-all duration-300 transform hover:scale-105">
                Visit Our Showroom
              </button>
              <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white font-semibold rounded-xl transition-all duration-300">
                View Certificates
              </button>
            </div>
          </div>

          {/* Right Column - Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {/* Large Image */}
              <div className="col-span-2 relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80"
                  alt="Granite Centre Showroom"
                  className="w-full h-[300px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40" />
                <div className="absolute bottom-6 left-6">
                  <span className="bg-white bg-opacity-90 text-black px-4 py-2 rounded-lg font-semibold text-sm">
                    Premium Showroom Experience
                  </span>
                </div>
              </div>

              {/* Small Images */}
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=400&q=80"
                  alt="Marble Collection"
                  className="w-full h-[200px] object-cover"
                />
                <div className="absolute inset-0 bg-black opacity-20" />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white bg-opacity-90 text-black px-3 py-1 rounded-lg font-medium text-xs">
                    Marble Collection
                  </span>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=400&q=80"
                  alt="Designer Tiles"
                  className="w-full h-[200px] object-cover"
                />
                <div className="absolute inset-0 bg-black opacity-20" />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white bg-opacity-90 text-black px-3 py-1 rounded-lg font-medium text-xs">
                    Designer Tiles
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-2xl border border-gray-100">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#D4AF37] mb-1">15+</div>
                <div className="text-sm text-gray-600">Years of Excellence</div>
              </div>
            </div>

            {/* Floating Quality Badge */}
            <div className="absolute -top-4 -right-4 bg-[#1A1A1A] text-white rounded-2xl p-4 shadow-xl">
              <div className="text-center">
                <Award size={24} className="text-[#D4AF37] mx-auto mb-2" />
                <div className="text-xs font-semibold">Premium Quality</div>
                <div className="text-xs opacity-80">Certified</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}