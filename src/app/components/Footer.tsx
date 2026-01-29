import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-cream pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <a href="#" className="flex flex-col mb-6">
              <span className="text-2xl font-serif font-bold text-soft-orange tracking-tight">RAHFAD</span>
              <span className="text-[10px] uppercase tracking-widest text-warm-brown -mt-1">Restaurant & Bakery</span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Providing delicious meals and freshly baked treats to the Abuja community with love and quality ingredients.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-warm-brown shadow-sm hover:text-soft-orange transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-warm-brown shadow-sm hover:text-soft-orange transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-warm-brown shadow-sm hover:text-soft-orange transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-warm-brown mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#home" className="hover:text-soft-orange transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-soft-orange transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-soft-orange transition-colors">Menu</a></li>
              <li><a href="#reviews" className="hover:text-soft-orange transition-colors">Reviews</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-warm-brown mb-6">Our Menu</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-soft-orange transition-colors">Main Meals</a></li>
              <li><a href="#" className="hover:text-soft-orange transition-colors">Shawarma</a></li>
              <li><a href="#" className="hover:text-soft-orange transition-colors">Bakery Items</a></li>
              <li><a href="#" className="hover:text-soft-orange transition-colors">Cold Drinks</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-warm-brown mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Subscribe for special offers and updates.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-soft-orange"
              />
              <button className="absolute right-2 top-2 bg-soft-orange text-white p-1.5 rounded-lg">
                <Mail className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>© 2026 Rahfad Restaurant and Bakery. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-soft-orange">Privacy Policy</a>
            <a href="#" className="hover:text-soft-orange">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
