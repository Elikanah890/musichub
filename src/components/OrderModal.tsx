import { useState } from 'react';
import { X, MessageCircle, MessageSquare, Phone } from 'lucide-react';
import { Product } from '../data/products';

interface OrderModalProps {
  product: Product | null;
  onClose: () => void;
}

interface OrderForm {
  customerName: string;
  phoneNumber: string;
  deliveryAddress: string;
  productSize: string;
  quantity: number;
}

export default function OrderModal({ product, onClose }: OrderModalProps) {
  const [formData, setFormData] = useState<OrderForm>({
    customerName: '',
    phoneNumber: '',
    deliveryAddress: '',
    productSize: 'Standard',
    quantity: 1
  });

  if (!product) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 1 : value
    }));
  };

  const generateOrderMessage = () => {
    return `*New Order from Karera Music Hub*

🎵 Product: ${product.name}
💰 Price: ${product.price}
📦 Quantity: ${formData.quantity}
📏 Size/Type: ${formData.productSize}

👤 Customer Details:
Name: ${formData.customerName}
Phone: ${formData.phoneNumber}
📍 Delivery Address: ${formData.deliveryAddress}`;
  };

  const isFormValid = () => {
    return formData.customerName.trim() !== '' &&
           formData.phoneNumber.trim() !== '' &&
           formData.deliveryAddress.trim() !== '' &&
           formData.quantity > 0;
  };

  const handleWhatsApp = () => {
    if (!isFormValid()) {
      alert('Please fill in all required fields');
      return;
    }
    const message = encodeURIComponent(generateOrderMessage());
    window.open(`https://wa.me/255784004690?text=${message}`, '_blank');
  };

  const handleSMS = () => {
    if (!isFormValid()) {
      alert('Please fill in all required fields');
      return;
    }
    const message = encodeURIComponent(generateOrderMessage());
    window.open(`sms:+255784004690?body=${message}`, '_blank');
  };

  const handleCall = () => {
    window.open('tel:+255784004690', '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-amber-500 to-orange-600 text-white p-6 rounded-t-3xl flex justify-between items-center shadow-lg">
          <div>
            <h2 className="text-2xl font-bold">Order Now</h2>
            <p className="text-amber-100 text-sm mt-1">{product.name}</p>
          </div>
          <button
            onClick={onClose}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-full transition-all"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-4 mb-6 border border-slate-200">
            <div className="flex items-center gap-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-24 h-24 object-cover rounded-xl shadow-md"
              />
              <div>
                <h3 className="font-bold text-lg text-slate-800">{product.name}</h3>
                <p className="text-2xl font-bold text-amber-600">{product.price}</p>
              </div>
            </div>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Customer Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors"
                placeholder="+255 XXX XXX XXX"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Delivery Address <span className="text-red-500">*</span>
              </label>
              <textarea
                name="deliveryAddress"
                value={formData.deliveryAddress}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors resize-none"
                placeholder="Enter your delivery address"
                rows={3}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Product Size/Type
                </label>
                <select
                  name="productSize"
                  value={formData.productSize}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors"
                >
                  <option value="Standard">Standard</option>
                  <option value="Professional">Professional</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Quantity <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-amber-500 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>
          </form>

          <div className="mt-8 space-y-3">
            <p className="text-center text-sm font-semibold text-slate-600 mb-4">
              Choose how to send your order:
            </p>

            <button
              onClick={handleWhatsApp}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
            >
              <MessageCircle size={24} />
              <span>Send Order via WhatsApp</span>
            </button>

            <button
              onClick={handleSMS}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
            >
              <MessageSquare size={24} />
              <span>Send Order via SMS</span>
            </button>

            <button
              onClick={handleCall}
              className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
            >
              <Phone size={24} />
              <span>Call Seller</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}