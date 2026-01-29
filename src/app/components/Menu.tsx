import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, ShoppingCart } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const menuCategories = ["All", "Meals", "Shawarma", "Bakery", "Drinks"];

const menuItems = [
  {
    id: 1,
    name: "Classic Chicken Shawarma",
    description: "Our signature wrap with spiced chicken, creamy sauce, and fresh veggies.",
    price: "₦2,500",
    category: "Shawarma",
    image: "https://images.unsplash.com/photo-1760888548893-bc2f7e09e972?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
    popular: true,
  },
  {
    id: 2,
    name: "Native Jollof Rice",
    description: "Richly seasoned rice served with your choice of protein.",
    price: "₦3,500",
    category: "Meals",
    image: "https://images.unsplash.com/photo-1664993101841-036f189719b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
    popular: true,
  },
  {
    id: 3,
    name: "Freshly Baked Wheat Bread",
    description: "Soft, oven-fresh wheat bread baked daily for the best taste.",
    price: "₦1,200",
    category: "Bakery",
    image: "https://images.unsplash.com/photo-1759459981049-1a658da71c33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
    popular: false,
  },
  {
    id: 4,
    name: "Assorted Pastries Box",
    description: "A selection of meat pies, donuts, and sausage rolls.",
    price: "₦4,500",
    category: "Bakery",
    image: "https://images.unsplash.com/photo-1759459981049-1a658da71c33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
    popular: true,
  },
  {
    id: 5,
    name: "Fruit Parfait",
    description: "Layers of fresh fruits, yogurt, and granola.",
    price: "₦2,000",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1759459981049-1a658da71c33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
    popular: false,
  },
  {
    id: 6,
    name: "Grilled Fish & Chips",
    description: "Well-marinated grilled fish served with crispy potato fries.",
    price: "₦4,800",
    category: "Meals",
    image: "https://images.unsplash.com/photo-1664993101841-036f189719b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
    popular: false,
  }
];

export const Menu = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems = activeTab === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-soft-orange font-bold uppercase tracking-widest text-sm mb-4 block">Our Menu</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Explore Our Delicious Menu</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            From quick snacks to full hearty meals, we have something to satisfy every craving. Price range: ₦1 – ₦5,000.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeTab === cat 
                  ? "bg-soft-orange text-white shadow-lg shadow-orange-100" 
                  : "bg-white text-warm-brown hover:bg-gray-50 border border-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.popular && (
                    <div className="absolute top-4 left-4 bg-soft-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                      Popular
                    </div>
                  )}
                  <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg text-soft-orange hover:bg-soft-orange hover:text-white transition-colors">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-warm-brown">{item.name}</h3>
                    <span className="text-soft-orange font-bold text-lg">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <a 
                    href="#order"
                    className="w-full flex items-center justify-center space-x-2 py-3 border border-soft-orange/20 text-soft-orange font-bold rounded-xl hover:bg-soft-orange hover:text-white transition-all group"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Order Now</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
