import { Music2, MapPin, Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 rounded-xl shadow-lg">
              <Music2 size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Karera Music Hub
              </h1>
              <div className="flex items-center gap-2 text-slate-300 text-sm mt-1">
                <MapPin size={16} />
                <span>Mbeya, near MUST</span>
              </div>
            </div>
          </div>

          <a
            href="tel:+255784004690"
            className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            <Phone size={20} />
            <span>+255 784 004 690</span>
          </a>
        </div>
      </div>
    </header>
  );
}