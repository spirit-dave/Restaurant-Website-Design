import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const galleryImages = [
  "https://images.unsplash.com/photo-1664993101841-036f189719b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
  "https://images.unsplash.com/photo-1760888548893-bc2f7e09e972?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
  "https://images.unsplash.com/photo-1765894711185-63800b16dbba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
  "https://images.unsplash.com/photo-1759459981049-1a658da71c33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
  "https://images.unsplash.com/photo-1664993101841-036f189719b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
  "https://images.unsplash.com/photo-1760888548893-bc2f7e09e972?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
];

export const Gallery = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-soft-green font-bold uppercase tracking-widest text-sm mb-4 block">Our Gallery</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">A Taste of Rahfad</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {galleryImages.map((img, idx) => (
            <div 
              key={idx} 
              className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer"
            >
              <ImageWithFallback
                src={img}
                alt={`Gallery image ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold text-sm">View</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
