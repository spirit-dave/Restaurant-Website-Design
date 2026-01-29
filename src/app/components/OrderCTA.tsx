import { Phone, MessageSquare, Truck, Clock } from "lucide-react";

export const OrderCTA = () => {
  return (
    <section id="order" className="py-20 bg-warm-brown text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-soft-orange/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="bg-soft-orange/90 backdrop-blur-md rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-2xl">
          <div className="mb-10 md:mb-0 md:mr-10 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white">
              Hungry? Order Now!
            </h2>
            <p className="text-orange-50 font-medium text-lg max-w-md opacity-90 mb-8">
              Get your favorite meals delivered to your doorstep or ready for pickup. Freshness guaranteed.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold">Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold">No Wait Time</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col space-y-4 w-full md:w-auto">
            <a 
              href="tel:+2348101449885"
              className="bg-white text-soft-orange px-10 py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:scale-105 transition-transform shadow-xl text-lg"
            >
              <Phone className="w-6 h-6" />
              <span>Call +234 810 144 9885</span>
            </a>
            <button className="bg-warm-brown text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:scale-105 transition-transform shadow-xl border border-white/10 text-lg">
              <MessageSquare className="w-6 h-6" />
              <span>Order via WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
