import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Star, ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Newsletter from '../components/Newsletter';
import { getProducts } from '../services/api';

const sidebarCategories = ['Mobile accessory', 'Electronics', 'Smartphones', 'Modern tech'];
const brands = ['Samsung', 'Apple', 'Huawei', 'Pocco', 'Lenovo'];
const features = ['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory'];
const conditions = ['Any', 'Refurbished', 'Brand new', 'Old items'];

export default function Products() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const featured = searchParams.get('featured') || '';

  useEffect(() => {
    setLoading(true);
    getProducts({
      search,
      category: category || undefined,
      featured: featured || undefined,
      page,
      limit: view === 'grid' ? 16 : 5,
    })
      .then((res) => {
        setProducts(res.data.products);
        setTotal(res.data.total);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [search, category, featured, page, view]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-screen-xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 flex-wrap">
          <Link to="/" className="hover:text-brand-600">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span>Clothings</span>
          <ChevronRight className="h-3 w-3" />
          <span>Men&apos;s wear</span>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gray-800">Summer clothing</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-4">
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="bg-white rounded-md border border-gray-200 p-4 space-y-5 text-sm">
              <div>
                <p className="font-semibold mb-2">Category</p>
                <p className="text-gray-500 text-xs mb-2">12,911 items in Mobile accessory</p>
                {sidebarCategories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 py-1 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span>{cat}</span>
                  </label>
                ))}
                <button className="text-brand-600 text-xs mt-1">See all</button>
              </div>
              <div>
                <p className="font-semibold mb-2">Brands</p>
                {brands.map((b) => (
                  <label key={b} className="flex items-center gap-2 py-1 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span>{b}</span>
                  </label>
                ))}
                <button className="text-brand-600 text-xs mt-1">See all</button>
              </div>
              <div>
                <p className="font-semibold mb-2">Features</p>
                {features.map((f) => (
                  <label key={f} className="flex items-center gap-2 py-1 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span>{f}</span>
                  </label>
                ))}
              </div>
              <div>
                <p className="font-semibold mb-2">Price range</p>
                <div className="flex gap-2">
                  <input type="number" placeholder="Min" className="w-full border rounded px-2 py-1 text-xs" />
                  <input type="number" placeholder="Max" className="w-full border rounded px-2 py-1 text-xs" />
                </div>
                <button className="mt-2 w-full bg-brand-600 text-white py-1.5 rounded text-xs">Apply</button>
              </div>
              <div>
                <p className="font-semibold mb-2">Condition</p>
                {conditions.map((c) => (
                  <label key={c} className="flex items-center gap-2 py-1 cursor-pointer">
                    <input type="radio" name="condition" className="rounded-full" />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <p className="text-sm text-gray-600">{total} products found</p>
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-1 text-sm">
                  <input type="checkbox" /> Verified only
                </label>
                <label className="flex items-center gap-1 text-sm">
                  <input type="checkbox" /> Featured
                </label>
                <select
                  value={view}
                  onChange={(e) => { setView(e.target.value); setPage(1); }}
                  className="border rounded px-2 py-1 text-sm"
                >
                  <option value="grid">Grid view</option>
                  <option value="list">List view</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {products.map((product) => (
                  <Link key={product._id} to={`/product/${product._id}`} className="bg-white border border-gray-200 rounded-md p-3 hover:shadow-md transition-shadow flex flex-col">
                    <img src={product.image} alt={product.name} className="h-36 w-full object-contain mb-2" />
                    <div className="flex items-center gap-1 mb-1 flex-wrap">
                      <span className="text-sm font-bold text-gray-900">${product.price}</span>
                      {product.originalPrice && <span className="text-xs text-gray-400 line-through">${product.originalPrice}</span>}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{product.rating || 7.5}</span>
                    </div>
                    <p className="text-xs text-gray-800 font-medium line-clamp-2 flex-1">{product.name}</p>
                    <span className="text-xs text-green-600 mt-1">Free Shipping</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product._id} className="bg-white border border-gray-200 rounded-md p-4 flex flex-col sm:flex-row gap-4">
                    <img src={product.image} alt={product.name} className="w-full sm:w-40 h-40 object-contain flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl font-bold text-gray-900">${product.price}</span>
                        {product.originalPrice && <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>}
                        <span className="flex items-center gap-1 text-sm text-gray-500">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />{product.rating}
                        </span>
                        <span className="text-sm text-gray-500">{product.orders} orders</span>
                        <span className="text-sm text-green-600">Free Shipping</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description || 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}</p>
                      <Link to={`/product/${product._id}`} className="inline-block bg-brand-600 text-white px-4 py-2 rounded text-sm hover:bg-brand-700">
                        View details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {total > 0 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                <span className="text-sm text-gray-500">Show 10</span>
                {Array.from({ length: Math.min(3, Math.ceil(total / 10)) }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-8 h-8 rounded text-sm ${page === i + 1 ? 'bg-brand-600 text-white' : 'border border-gray-300 text-gray-600'}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Newsletter />
      <Footer />
    </div>
  );
}
