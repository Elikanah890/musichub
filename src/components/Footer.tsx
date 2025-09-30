import { Music2, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-lg">
                <Music2 size={24} />
              </div>
              <h3 className="text-xl font-bold">Karera Music Hub</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Your trusted destination for quality musical instruments in Mbeya.
              We provide professional instruments for musicians of all levels.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-amber-400">Contact Us</h4>
            <div className="space-y-3 text-slate-300">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-amber-500" />
                <span>+255 784 004 690</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-amber-500" />
                <span>Mbeya, near MUST</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-amber-500" />
                <span>info@kareramusic.co.tz</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-amber-400">Opening Hours</h4>
            <div className="space-y-2 text-slate-300 text-sm">
              <p><span className="font-semibold">Monday - Friday:</span> 8:00 AM - 8:00 PM</p>
              <p><span className="font-semibold">Saturday:</span> 9:00 AM - 6:00 PM</p>
              <p><span className="font-semibold">Sunday:</span> 10:00 AM - 4:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6">
          <p className="text-center text-slate-400 text-sm">
            © 2025 Karera Music World | Mbeya (near MUST) | All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}