import { motion } from "motion/react";
import { ArrowRight, Star, Clock, MapPin, Navigation } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden bg-cream">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-soft-orange/5 rounded-bl-full -z-0 opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
              <div className="flex text-yellow-500">
                {[...Array(4)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                <Star className="w-4 h-4 fill-current text-gray-300" />
              </div>
              <span className="text-sm font-semibold text-warm-brown">4.1 (7 reviews)</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">
              Delicious Meals & <span className="text-soft-orange">Freshly Baked</span> Treats in Abuja
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              Experience the best of Abuja's flavors. From spicy meals to our signature shawarma and oven-fresh bakery items. Dine-in, drive-through, or no-contact delivery.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <a 
                href="#order"
                className="bg-soft-orange text-white px-8 py-4 rounded-full font-bold flex items-center space-x-2 hover:bg-orange-700 transition-all shadow-xl shadow-orange-100 group"
              >
                <span>Order Online</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#menu"
                className="bg-white text-warm-brown border border-gray-200 px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-all text-center"
              >
                View Menu
              </a>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span>Dine-in</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span>Drive-through</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span>No-contact Delivery</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1664993101841-036f189719b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg"
                alt="Delicious Nigerian Jollof Rice"
                className="w-full h-[500px] object-cover"
              />
            </div>
            
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-4 max-w-[240px]"
            >
              <div className="w-12 h-12 bg-soft-orange/10 rounded-full flex items-center justify-center text-soft-orange">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Opening Hours</p>
                <p className="text-sm font-bold text-warm-brown">Opens at 8:30am</p>
              </div>
            </motion.div>

            {/* Floating Location Card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-4 max-w-[240px]"
            >
              <div className="w-12 h-12 bg-soft-green/10 rounded-full flex items-center justify-center text-soft-green">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Our Location</p>
                <p className="text-sm font-bold text-warm-brown">Okada Junction, Abuja</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
