import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Shield, Headphones, Truck } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Newsletter from '../components/Newsletter';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, saved, cartCount, subtotal, updateQty, removeFromCart, clearCart, saveForLater, moveToCart } = useCart();
  const discount = cart.length > 0 ? 60 : 0;
  const tax = subtotal * 0.01;
  const total = subtotal - discount + tax;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-screen-xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">My cart ({cartCount})</h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <p className="text-gray-500 mb-4">Your cart is empty</p>
            <Link to="/products" className="bg-brand-600 text-white px-6 py-2 rounded text-sm hover:bg-brand-700">Back to shop</Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Cart items */}
            <div className="flex-1 space-y-4">
              {cart.map((item) => (
                <div key={item._id} className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row gap-4">
                  <img src={item.image} alt={item.name} className="w-full sm:w-24 h-24 object-contain flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">{item.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">Size: medium, Color: blue, Material: Plastic</p>
                    <p className="text-xs text-gray-500">Seller: Artel Market</p>
                    <div className="flex items-center gap-4 mt-3 flex-wrap">
                      <div className="flex items-center border border-gray-300 rounded">
                        <button onClick={() => updateQty(item._id, item.qty - 1)} className="px-2 py-1 hover:bg-gray-50"><Minus className="h-3 w-3" /></button>
                        <span className="px-3 text-sm">{item.qty}</span>
                        <button onClick={() => updateQty(item._id, item.qty + 1)} className="px-2 py-1 hover:bg-gray-50"><Plus className="h-3 w-3" /></button>
                      </div>
                      <span className="font-bold text-gray-900">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                    <div className="flex gap-4 mt-2">
                      <button onClick={() => removeFromCart(item._id)} className="text-xs text-red-500 hover:underline">Remove</button>
                      <button onClick={() => saveForLater(item)} className="text-xs text-brand-600 hover:underline">Save for later</button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-between">
                <Link to="/products" className="text-brand-600 text-sm hover:underline">Back to shop</Link>
                <button onClick={clearCart} className="text-red-500 text-sm hover:underline">Remove all</button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                {[
                  { icon: Shield, title: 'Secure payment', desc: 'Have you ever finally just' },
                  { icon: Headphones, title: 'Customer support', desc: 'Have you ever finally just' },
                  { icon: Truck, title: 'Free delivery', desc: 'Have you ever finally just' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="bg-white border border-gray-200 rounded-lg p-4 flex items-start gap-3">
                    <Icon className="h-5 w-5 text-brand-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">{title}</p>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="bg-white border border-gray-200 rounded-lg p-4 sticky top-24">
                <div className="flex gap-2 mb-4">
                  <input type="text" placeholder="Add coupon" className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none" />
                  <button className="bg-gray-100 border border-gray-300 px-4 py-2 rounded text-sm hover:bg-gray-200">Apply</button>
                </div>
                <div className="space-y-2 text-sm border-t border-gray-200 pt-4">
                  <div className="flex justify-between"><span className="text-gray-500">Subtotal:</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-green-600"><span>Discount:</span><span>- ${discount.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Tax:</span><span>+ ${tax.toFixed(2)}</span></div>
                  <div className="flex justify-between font-bold text-base border-t border-gray-200 pt-2">
                    <span>Total:</span><span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <button className="w-full bg-brand-600 hover:bg-brand-700 text-white py-3 rounded mt-4 font-medium text-sm">
                  Checkout
                </button>
                <div className="flex justify-center gap-2 mt-4">
                  {['/images/flags/usa.png', '/images/flags/china.png', '/images/flags/france.png', '/images/flags/germany.png'].map((flag, i) => (
                    <img key={i} src={flag} alt="payment" className="w-8 h-5 object-cover rounded-sm" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Saved for later */}
        {saved.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-4">Saved for later</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {saved.map((item) => (
                <div key={item._id} className="bg-white border border-gray-200 rounded-lg p-3">
                  <img src={item.image} alt={item.name} className="h-28 w-full object-contain mb-2" />
                  <p className="text-sm font-bold">${item.price}</p>
                  <p className="text-xs text-gray-600 line-clamp-2 mt-1">{item.name}</p>
                  <button onClick={() => moveToCart(item)} className="mt-2 w-full border border-brand-600 text-brand-600 py-1.5 rounded text-xs hover:bg-brand-50">
                    Move to cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between text-white">
          <div>
            <h3 className="text-xl font-bold">Super discount on more than 100 USD</h3>
            <p className="text-blue-100 text-sm mt-1">Have you ever finally just write dummy info</p>
          </div>
          <Link to="/products" className="mt-4 sm:mt-0 bg-[#f5a623] text-white px-6 py-2 rounded font-medium text-sm hover:bg-[#e09515]">
            Shop now
          </Link>
        </div>
      </div>
      <Newsletter />
      <Footer />
    </div>
  );
}
