import { Music, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 text-white py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1327430/pexels-photo-1327430.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="text-amber-400 animate-pulse" size={32} />
            <Music className="text-amber-400" size={40} />
            <Sparkles className="text-amber-400 animate-pulse" size={32} />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Premium Musical Instruments
            <span className="block text-amber-400 mt-2">For Every Musician</span>
          </h2>

          <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
            Discover our extensive collection of professional-grade instruments.
            From guitars to drums, keyboards to brass — we have everything you need to create beautiful music.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm px-6 py-3 rounded-full border border-amber-400">
              ✨ Premium Quality
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm px-6 py-3 rounded-full border border-amber-400">
              🚚 Fast Delivery
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm px-6 py-3 rounded-full border border-amber-400">
              💯 Authentic Products
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}