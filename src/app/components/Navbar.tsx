import { motion } from "motion/react";
import { Search, ShoppingBag, Menu as MenuIcon, X, Phone, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="#" className="flex flex-col">
          <span className="text-2xl font-serif font-bold text-soft-orange tracking-tight">RAHFAD</span>
          <span className="text-[10px] uppercase tracking-widest text-warm-brown -mt-1">Restaurant & Bakery</span>
        </a>

        {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-warm-brown hover:text-soft-orange transition-colors font-medium text-sm"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#order"
            className="bg-soft-orange text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-orange-700 transition-colors shadow-lg shadow-orange-200"
          >
            Order Online
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button className="text-warm-brown">
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-warm-brown">
            {isOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white absolute top-full left-0 right-0 border-t border-gray-100 shadow-xl"
        >
          <div className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-warm-brown font-medium py-2 border-b border-gray-50"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#order"
              onClick={() => setIsOpen(false)}
              className="bg-soft-orange text-white px-6 py-3 rounded-xl font-semibold text-center"
            >
              Order Online
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};
