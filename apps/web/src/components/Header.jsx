import { useState } from "react";
import { ChevronDown, Menu, X, Phone, MessageCircle } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <header
        className="bg-[#1A1A1A] h-20 px-6 fixed w-full top-0 z-50 backdrop-blur-sm bg-opacity-95"
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between h-full">
          {/* Logo block */}
          <div className="flex items-center space-x-3">
            <img
              src="https://ucarecdn.com/dd48928c-60a9-43e2-9556-f4b22bce04e1/-/format/auto/"
              alt="Granite Centre Logo"
              className="h-12 w-auto"
            />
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

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white opacity-90 hover:opacity-100 hover:text-[#C0392B] transition-colors duration-200 font-medium text-base focus:outline-none focus:ring-2 focus:ring-[#0E6AA8] focus:ring-offset-2 focus:ring-offset-[#1A1A1A]"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#333] text-white hover:border-[#0E6AA8] hover:text-[#0E6AA8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6AA8] focus:ring-offset-2 focus:ring-offset-[#1A1A1A]"
            >
              <Phone size={16} />
              <span className="text-sm font-medium">Call Now</span>
            </a>
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#C0392B] to-[#0E6AA8] hover:from-[#0E6AA8] hover:to-[#C0392B] text-white font-semibold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0E6AA8] focus:ring-offset-2 focus:ring-offset-[#1A1A1A]">
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white focus:outline-none focus:ring-2 focus:ring-[#0E6AA8] focus:ring-offset-2 focus:ring-offset-[#1A1A1A] rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-[#1A1A1A] z-50 flex flex-col">
            {/* Mobile Header */}
            <div className="flex items-center justify-between h-20 px-6 border-b border-[#333]">
              <div className="flex items-center space-x-3">
                <img
                  src="https://ucarecdn.com/dd48928c-60a9-43e2-9556-f4b22bce04e1/-/format/auto/"
                  alt="Granite Centre Logo"
                  className="h-10 w-auto"
                />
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
              <button
                className="p-2 text-white focus:outline-none focus:ring-2 focus:ring-[#0E6AA8] focus:ring-offset-2 focus:ring-offset-[#1A1A1A] rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close mobile menu"
              >
                <X size={24} />
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex-1 px-6 py-6 space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block py-3 text-white opacity-90 hover:opacity-100 hover:text-[#C0392B] transition-colors duration-200 font-medium text-lg border-b border-[#333] last:border-b-0"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Mobile Action Buttons */}
            <div className="px-6 py-6 space-y-3 border-t border-[#333]">
              <a
                href="tel:+919876543210"
                className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl border border-[#333] text-white hover:border-[#0E6AA8] hover:text-[#0E6AA8] transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Phone size={16} />
                <span className="font-medium">Call Now</span>
              </a>
              <button
                className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-[#C0392B] to-[#0E6AA8] text-white font-semibold transition-all duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get a Quote
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
