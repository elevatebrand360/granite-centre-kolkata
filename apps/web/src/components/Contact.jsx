import { MapPin, Phone, Clock, MessageCircle, Instagram, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-[#F8F7F4]">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="mb-4">
            <span className="inline-block px-4 py-2 bg-[#D4AF37] bg-opacity-20 text-[#D4AF37] rounded-full text-sm font-medium border border-[#D4AF37] border-opacity-30">
              Contact Us
            </span>
          </div>
          
          <h2
            className="text-4xl md:text-5xl lg:text-6xl text-[#1A1A1A] mb-6 leading-tight"
            style={{
              fontFamily: "Playfair Display, serif",
              fontWeight: "700",
            }}
          >
            Visit Our <span className="text-[#D4AF37] italic">Premium</span>
            <br />
            Showroom
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Experience our extensive collection in person. Our stone experts are ready to help you 
            find the perfect materials for your project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <div>
            {/* Address Card */}
            <div className="bg-white rounded-3xl p-8 shadow-lg mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-[#D4AF37] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">Showroom Address</h3>
                  <p className="text-gray-600 leading-relaxed">
                    84/2, Topsia Road (S), E.M. Byepass,<br />
                    near Biswakarma Building,<br />
                    Kolkata, West Bengal, 700046
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-[#D4AF37] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock size={24} className="text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">Business Hours</h3>
                  <div className="space-y-1 text-gray-600">
                    <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                    <p>Sunday: 10:00 AM - 5:00 PM</p>
                    <p className="text-sm text-[#D4AF37] font-medium">Extended hours by appointment</p>
                  </div>
                </div>
              </div>

              {/* Contact Methods */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 p-4 bg-[#1A1A1A] text-white rounded-xl hover:bg-[#2D2D2D] transition-colors duration-200"
                >
                  <Phone size={20} />
                  <div>
                    <div className="text-sm opacity-80">Call Now</div>
                    <div className="font-semibold">+91 98765 43210</div>
                  </div>
                </a>

                <a
                  href="https://wa.me/919876543210"
                  className="flex items-center gap-3 p-4 bg-[#25D366] text-white rounded-xl hover:bg-[#20BA5A] transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={20} />
                  <div>
                    <div className="text-sm opacity-80">WhatsApp</div>
                    <div className="font-semibold">Chat Now</div>
                  </div>
                </a>
              </div>

              {/* Social Media */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-lg font-semibold text-[#1A1A1A] mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com/granitecentre"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#E4405F] to-[#C13584] text-white rounded-lg hover:shadow-lg transition-all duration-200"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={18} />
                    <span className="font-medium">Instagram</span>
                  </a>
                  
                  <a
                    href="mailto:info@granitecentre.com"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors duration-200"
                  >
                    <Mail size={18} />
                    <span className="font-medium">Email</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <button className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-black font-semibold text-lg rounded-xl transition-all duration-300 transform hover:scale-105">
                <span>Schedule Showroom Visit</span>
              </button>
              
              <button className="w-full flex items-center justify-center gap-3 px-8 py-4 border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white font-semibold text-lg rounded-xl transition-all duration-300">
                <span>Request Quote</span>
              </button>
            </div>
          </div>

          {/* Map */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
            <div className="aspect-[4/3]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.5969899699024!2d88.3869847!3d22.5579451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276a8d4e3c5e7%3A0x4e35b5c6b0bb3e99!2sTopsia%20Rd%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1703834567890!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Granite Centre Location"
              />
            </div>
            
            {/* Map Footer */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">Find Us Easily</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Located on Topsia Road near E.M. Bypass, our showroom is easily accessible 
                by car and public transport. Free parking available for visitors.
              </p>
              
              <button className="mt-4 inline-flex items-center gap-2 text-[#D4AF37] font-semibold hover:text-[#B8941F] transition-colors duration-200">
                <span>Get Directions</span>
                <MapPin size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 bg-white rounded-3xl p-12 shadow-lg">
          <h3 className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] mb-4">
            Ready to Transform Your Space?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our team of stone experts is ready to help you choose the perfect materials 
            and provide professional installation services for your project.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1A1A] hover:bg-[#2D2D2D] text-white font-semibold text-lg rounded-xl transition-all duration-300"
            >
              <Phone size={20} />
              <span>Call Now for Free Consultation</span>
            </a>
            
            <a
              href="https://wa.me/919876543210"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold text-lg rounded-xl transition-all duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={20} />
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}