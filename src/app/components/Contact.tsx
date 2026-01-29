import { MapPin, Phone, Clock, Mail, Share2, Save, Navigation } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-soft-orange font-bold uppercase tracking-widest text-sm mb-4 block">Visit Us</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">Location & Hours</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-cream rounded-2xl flex items-center justify-center text-soft-orange flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-warm-brown text-lg">Address</h4>
                  <p className="text-gray-500">Okada Junction, beside LEA School, Abuja, Nigeria</p>
                  <p className="text-sm text-soft-green font-bold mt-1">Plus Code: XC2V+6X Abuja</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-cream rounded-2xl flex items-center justify-center text-soft-orange flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-warm-brown text-lg">Opening Hours</h4>
                  <p className="text-gray-500">Monday - Sunday: 8:30am - 9:00pm</p>
                  <p className="text-sm text-soft-orange font-bold mt-1">Closed right now · Opens 8:30am</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-cream rounded-2xl flex items-center justify-center text-soft-orange flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-warm-brown text-lg">Phone Number</h4>
                  <p className="text-gray-500">+234 810 144 9885</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Rahfad+Restaurant+and+Bakery+Okada+Junction+Abuja"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-soft-orange text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
              <button className="flex items-center space-x-2 border border-gray-200 px-6 py-3 rounded-xl font-bold text-warm-brown hover:bg-gray-50 transition-colors">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
              <button className="flex items-center space-x-2 border border-gray-200 px-6 py-3 rounded-xl font-bold text-warm-brown hover:bg-gray-50 transition-colors">
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
            </div>
          </div>
          
          <div className="w-full h-[500px] rounded-[2.5rem] overflow-hidden shadow-xl border border-gray-100 relative group">
            {/* Embedded Map Mockup / Placeholder for actual Google Map */}
            <div className="absolute inset-0 bg-gray-100 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 bg-soft-orange/10 rounded-full flex items-center justify-center mb-4 text-soft-orange">
                <MapPin className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-warm-brown mb-2">Google Maps View</h3>
              <p className="text-gray-500 max-w-xs mb-6">
                Interactive map for XC2V+6X, Okada Junction, Abuja.
              </p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Rahfad+Restaurant+and+Bakery+Okada+Junction+Abuja"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white px-6 py-3 rounded-xl font-bold text-warm-brown shadow-sm border border-gray-200"
              >
                View on Google Maps
              </a>
            </div>
            
            {/* Visual overlay to simulate a real map */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.81!2d7.48!3d9.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0b0000000001%3A0x0!2zOcKwMDMnMDAuMCJOIDfCsDI4JzQ4LjAiRQ!5e0!3m2!1sen!2sng!4v1614123456789!5m2!1sen!2sng" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              className="absolute inset-0 z-10"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};
