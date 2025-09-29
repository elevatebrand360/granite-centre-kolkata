import { MapPin, Phone, Clock, MessageCircle, Instagram, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  const productCategories = [
    { name: "Black Granite", href: "#products" },
    { name: "Colored Granite", href: "#products" },
    { name: "Calacatta Costta Quartz", href: "#products" },
    { name: "Imperial Black Quartz", href: "#products" },
    { name: "Carrara Marble", href: "#products" },
    { name: "Designer Tiles", href: "#products" },
  ];

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
    { name: "Certificates", href: "#" },
    { name: "Installation Services", href: "#" },
    { name: "Maintenance Guide", href: "#" },
  ];

  return (
    <footer className="bg-[#1A1A1A] text-white py-16 px-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#C0392B] to-[#0E6AA8] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">GC</span>
              </div>
              <div>
                <span 
                  className="text-white font-semibold text-xl block leading-tight"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Granite Centre
                </span>
                <span className="text-[#0E6AA8] text-xs font-medium">Kolkata</span>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-6">
              Premium stone specialists serving Kolkata for over 15 years. 
              Transforming spaces with exquisite granite, marble, and designer tiles.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin size={16} className="text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm">84/2, Topsia Road (S), E.M. Byepass, Kolkata</span>
              </div>
              
              <div className="flex items-center gap-3 text-gray-300">
                <Phone size={16} className="text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </div>
              
              <div className="flex items-center gap-3 text-gray-300">
                <Clock size={16} className="text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm">Mon-Sat: 9AM-7PM, Sun: 10AM-5PM</span>
              </div>
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[#0E6AA8]">Product Categories</h3>
            <div className="space-y-3">
              {productCategories.map((category) => (
                <a
                  key={category.name}
                  href={category.href}
                  className="block text-gray-300 hover:text-[#C0392B] transition-colors duration-200 text-sm"
                >
                  {category.name}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[#0E6AA8]">Quick Links</h3>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-300 hover:text-[#C0392B] transition-colors duration-200 text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect With Us */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[#0E6AA8]">Connect With Us</h3>
            
            {/* Social Links */}
            <div className="space-y-4 mb-6">
              <a
                href="https://wa.me/919876543210"
                className="flex items-center gap-3 p-3 bg-[#0E6AA8] hover:bg-[#0B5A8E] rounded-xl transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                <span className="text-sm font-medium">WhatsApp</span>
              </a>

              <a
                href="https://instagram.com/granitecentre"
                className="flex items-center gap-3 p-3 bg-[#C0392B] hover:bg-[#A93226] rounded-xl transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={18} />
                <span className="text-sm font-medium">Instagram</span>
              </a>

              <a
                href="mailto:info@granitecentre.com"
                className="flex items-center gap-3 p-3 bg-[#2A2A2A] hover:bg-[#3A3A3A] rounded-xl transition-colors duration-200"
              >
                <Mail size={18} />
                <span className="text-sm font-medium">Email Us</span>
              </a>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-[#2A2A2A] rounded-xl p-4">
              <h4 className="text-sm font-semibold mb-3">Stay Updated</h4>
              <p className="text-xs text-gray-400 mb-3">Get latest product updates and offers</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-[#1A1A1A] border border-gray-600 rounded-lg text-white text-xs focus:outline-none focus:border-[#0E6AA8]"
                />
                <button className="px-3 py-2 bg-[#C0392B] hover:bg-[#A93226] text-white rounded-lg transition-colors duration-200">
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Bar */}
        <div className="bg-gradient-to-r from-[#C0392B] to-[#0E6AA8] rounded-2xl p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Ready to Start Your Project?</h3>
              <p className="text-white opacity-90">Visit our showroom or get a free consultation today.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 px-6 py-3 bg-white text-[#1A1A1A] font-semibold rounded-xl hover:bg-gray-100 transition-colors duration-200">
                Visit Showroom
              </button>
              <button className="flex-1 px-6 py-3 bg-[#1A1A1A] text-white font-semibold rounded-xl hover:bg-[#2D2D2D] transition-colors duration-200">
                Get Quote
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">
              © 2024 Granite Centre Kolkata. All rights reserved.
            </div>
            
            <div className="flex items-center gap-8 text-sm text-gray-400">
              <a href="#" className="hover:text-[#0E6AA8] transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#0E6AA8] transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="hover:text-[#0E6AA8] transition-colors duration-200">
                Warranty
              </a>
            </div>
          </div>
          
          {/* SEO Keywords */}
          <div className="mt-6 text-xs text-gray-500 text-center">
            Granite Dealer in Kolkata | Marble Supplier Kolkata | Quartz Countertops Kolkata | 
            Premium Stone Specialist | Designer Tiles Kolkata | Natural Stone Flooring
          </div>
        </div>
      </div>
    </footer>
  );
}