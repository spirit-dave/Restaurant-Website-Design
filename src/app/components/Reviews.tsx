import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Chijioke A.",
    rating: 5,
    comment: "One of the best shawarma I’ve tasted. The flavor is consistent and the service is fast.",
    date: "2 months ago",
    vibe: "Quiet atmosphere, no wait time"
  },
  {
    id: 2,
    name: "Fatima B.",
    rating: 4,
    comment: "Love their fresh bread. It's always warm and soft. The place is very clean too.",
    date: "1 month ago",
    vibe: "Hygienic, friendly staff"
  },
  {
    id: 3,
    name: "Samuel O.",
    rating: 5,
    comment: "Great spot for a quick lunch at Okada Junction. Highly recommended for their jollof rice.",
    date: "3 weeks ago",
    vibe: "Great for dine-in"
  }
];

export const Reviews = () => {
  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-soft-orange/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-soft-green font-bold uppercase tracking-widest text-sm mb-4 block">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">What Our Customers Say</h2>
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="text-warm-brown font-bold text-lg">4.1 / 5.0</span>
          </div>
          <p className="text-gray-500">Based on Google Reviews and local feedback</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-cream border border-gray-100 shadow-sm relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-soft-orange/10" />
              
              <div className="flex text-yellow-500 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              
              <p className="text-warm-brown font-medium text-lg italic mb-6 leading-relaxed">
                “{review.comment}”
              </p>
              
              <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                <div>
                  <h4 className="font-bold text-warm-brown">{review.name}</h4>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
                <div className="bg-white px-3 py-1 rounded-full text-[10px] font-bold text-soft-green uppercase tracking-wider border border-soft-green/20">
                  {review.vibe}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
