import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ChevronRight, Heart } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Newsletter from '../components/Newsletter';
import { getProduct, getProducts } from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    getProduct(id)
      .then((res) => {
        setProduct(res.data);
        return getProducts({ category: res.data.category, limit: 6 });
      })
      .then((res) => setRelated(res.data.products.filter((p) => p._id !== id).slice(0, 5)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Product not found</p>
      </div>
    );
  }

  const images = product.images?.length ? [...new Set(product.images)] : [product.image];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-screen-xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 flex-wrap">
          <Link to="/" className="hover:text-brand-600">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/products" className="hover:text-brand-600">Clothings</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gray-800">{product.category}</span>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 lg:p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Images */}
            <div className="lg:w-1/2">
              <div className="border border-gray-200 rounded-md p-4 mb-3">
                <img src={images[selectedImage]} alt={product.name} className="w-full h-64 lg:h-80 object-contain" />
              </div>
              {images.length > 1 && (
                <div className="flex gap-2">
                  {images.map((img, i) => (
                    <button key={img} onClick={() => setSelectedImage(i)} className={`border rounded p-1 w-16 h-16 ${selectedImage === i ? 'border-brand-500' : 'border-gray-200'}`}>
                      <img src={img} alt="" className="w-full h-full object-contain" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="lg:w-1/2">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded">In stock</span>
              </div>
              <h1 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-3 mb-4 text-sm text-gray-500">
                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />{product.rating}</span>
                <span>{product.orders || 32} reviews</span>
                <span>{product.orders || 154} sold</span>
              </div>

              <div className="flex gap-3 mb-4">
                {[product.price, product.originalPrice || product.price * 0.9, product.price * 0.8].filter(Boolean).map((price, i) => (
                  <div key={i} className={`border rounded px-3 py-2 text-center ${i === 0 ? 'border-brand-500 bg-blue-50' : 'border-gray-200'}`}>
                    <p className="font-bold text-gray-900">${price?.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">{['50-100 pcs', '100-700 pcs', '700+ pcs'][i]}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                {[['Price:', 'Negotiable'], ['Type:', 'Classic shoes'], ['Material:', 'Plastic material'], ['Design:', 'Modern nice']].map(([k, v]) => (
                  <div key={k} className="flex gap-2">
                    <span className="text-gray-500">{k}</span>
                    <span className="font-medium">{v}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-md">
                <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold">R</div>
                <div>
                  <p className="text-sm font-medium">Germany, Berlin</p>
                  <p className="text-xs text-green-600">Verified Seller</p>
                  <p className="text-xs text-gray-500">Worldwide shipping</p>
                </div>
              </div>

              <div className="flex gap-3 flex-wrap">
                <button onClick={() => addToCart(product)} className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded text-sm font-medium">
                  Add to cart
                </button>
                <button className="border border-gray-300 px-6 py-2.5 rounded text-sm hover:bg-gray-50">Send inquiry</button>
                <button className="border border-gray-300 p-2.5 rounded hover:bg-gray-50"><Heart className="h-5 w-5 text-gray-500" /></button>
              </div>

              <div className="mt-4 p-3 border border-gray-200 rounded-md">
                <p className="text-sm font-medium">Supplier</p>
                <p className="text-sm text-brand-600">{product.supplier || 'Guanjoi Trading LLC'}</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6 border-t border-gray-200 pt-4">
            <div className="flex gap-6 border-b border-gray-200 mb-4 overflow-x-auto">
              {['description', 'reviews', 'shipping', 'about seller'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-sm capitalize whitespace-nowrap ${activeTab === tab ? 'border-b-2 border-brand-600 text-brand-600 font-medium' : 'text-gray-500'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            {activeTab === 'description' && (
              <div className="text-sm text-gray-600 space-y-3">
                <p>{product.description || 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                  {[['Model', '#8786867'], ['Style', 'Classic style'], ['Certificate', 'ISO-898921212'], ['Size', '34mm x 450mm x 19mm']].map(([k, v]) => (
                    <div key={k} className="bg-gray-50 p-3 rounded">
                      <p className="text-xs text-gray-500">{k}</p>
                      <p className="text-sm font-medium">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* You may like */}
        {related.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">You may like</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {related.map((p) => (
                <Link key={p._id} to={`/product/${p._id}`} className="bg-white border border-gray-200 rounded-md p-3 hover:shadow-md">
                  <img src={p.image} alt={p.name} className="h-28 w-full object-contain mb-2" />
                  <p className="text-xs text-gray-700 line-clamp-2">{p.name}</p>
                  <p className="text-sm font-semibold mt-1">${p.price} - ${(p.price * 1.5).toFixed(2)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Related products */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-4">Related products</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {related.slice(0, 6).map((p) => (
              <Link key={p._id} to={`/product/${p._id}`} className="bg-white border border-gray-200 rounded-md p-3 text-center hover:shadow-md">
                <img src={p.image} alt={p.name} className="h-24 w-full object-contain mb-2" />
                <p className="text-xs text-gray-700">{p.name}</p>
                <p className="text-sm font-semibold text-brand-600 mt-1">${p.price}-${(p.price * 1.25).toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between text-white">
          <div>
            <h3 className="text-xl font-bold">Super discount on more than 100 USD</h3>
            <p className="text-blue-100 text-sm mt-1">Have you ever finally just write dummy info</p>
          </div>
          <Link to="/products" className="mt-4 sm:mt-0 bg-[#f5a623] hover:bg-[#e09515] text-white px-6 py-2 rounded font-medium text-sm">
            Shop now
          </Link>
        </div>
      </div>
      <Newsletter />
      <Footer />
    </div>
  );
}
