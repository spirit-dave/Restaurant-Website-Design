import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1765894711185-63800b16dbba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg"
                  alt="Restaurant Interior"
                  className="rounded-2xl h-64 w-full object-cover shadow-lg"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1759459981049-1a658da71c33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg"
                  alt="Bakery Items"
                  className="rounded-2xl h-48 w-full object-cover shadow-lg"
                />
              </div>
              <div className="pt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1760888548893-bc2f7e09e972?crop=entropy&cs=tinysrgb&fit=max&fm=jpg"
                  alt="Shawarma"
                  className="rounded-2xl h-96 w-full object-cover shadow-lg"
                />
              </div>
            </div>
            {/* Decoration */}
            <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-soft-green/10 rounded-full blur-3xl" />
          </div>

          <div className="order-1 md:order-2">
            <span className="text-soft-green font-bold uppercase tracking-widest text-sm mb-4 block">About Us</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 leading-tight">
              Rahfad Restaurant and Bakery: Quality You Can Taste
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Located at Okada Junction, beside LEA School in Abuja, Rahfad is your go-to destination for mouthwatering meals and oven-fresh treats. We pride ourselves on using the finest ingredients to ensure every bite is a delight.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                "100% Fresh & High-Quality Ingredients",
                "Wide Variety of Meals & Bakery Items",
                "Professional & Warm Customer Service",
                "Hygienic and Welcoming Environment"
              ].map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-soft-orange/10 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-soft-orange" />
                  </div>
                  <span className="text-warm-brown font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="bg-muted p-6 rounded-2xl border-l-4 border-soft-orange">
              <p className="italic text-gray-700">
                "Our mission is to provide Abuja residents with delicious, affordable, and high-quality dining options that bring people together."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
