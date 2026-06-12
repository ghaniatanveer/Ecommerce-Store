import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, User, MessageCircle, Package, ShoppingCart, Menu, Search, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { label: 'Hot offers', to: '/products?featured=true' },
  { label: 'Gift boxes', to: '/products?category=Clothes%20and%20wear' },
  { label: 'Projects', section: 'inquiry', path: '/' },
  { label: 'Menu item', to: '/products?category=Electronics' },
  { label: 'Help', section: 'help' },
];

export default function Header({ onSearch }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (sectionId, path = location.pathname) => {
    const scroll = () => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    if (location.pathname !== path) {
      navigate(path);
      setTimeout(scroll, 400);
    } else {
      scroll();
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?search=${search}&category=${category}`);
    onSearch?.(search, category);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#377fe7] flex items-center justify-center shadow-[4px_0_0_rgba(13,110,253,0.2)]">
                <ShoppingBag className="h-5 w-5 text-[#c5dcfe]" />
              </div>
              <span className="text-xl font-semibold text-brand-400 hidden sm:block">Brand</span>
            </Link>
          </div>

          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-2xl mx-4">
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 border border-gray-300 rounded-l-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-l-0 border-gray-300 px-3 py-2 text-sm bg-white focus:outline-none"
            >
              <option value="all">All category</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothes and wear">Clothes and wear</option>
              <option value="Home interiors">Home interiors</option>
              <option value="Mobile accessory">Mobile accessory</option>
            </select>
            <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2 rounded-r-md text-sm font-medium">
              Search
            </button>
          </form>

          <div className="flex items-center gap-4 sm:gap-6">
            <Link to="/products" className="hidden lg:flex flex-col items-center text-gray-500 hover:text-brand-600 text-xs">
              <Package className="h-5 w-5" />
              <span className="mt-0.5">Orders</span>
            </Link>
            <a href="#" className="hidden lg:flex flex-col items-center text-gray-500 hover:text-brand-600 text-xs">
              <MessageCircle className="h-5 w-5" />
              <span className="mt-0.5">Message</span>
            </a>
            {user ? (
              <div className="hidden lg:flex flex-col items-center text-gray-500 text-xs relative group">
                <User className="h-5 w-5" />
                <span className="mt-0.5">{user.name.split(' ')[0]}</span>
                <div className="absolute top-full right-0 bg-white shadow-lg rounded-md py-2 w-36 hidden group-hover:block z-50">
                  {user.role === 'admin' && (
                    <Link to="/admin" className="block px-4 py-2 text-sm hover:bg-gray-50">Admin Panel</Link>
                  )}
                  <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Logout</button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="hidden lg:flex flex-col items-center text-gray-500 hover:text-brand-600 text-xs">
                <User className="h-5 w-5" />
                <span className="mt-0.5">Profile</span>
              </Link>
            )}
            <Link to="/cart" className="flex flex-col items-center text-gray-500 hover:text-brand-600 text-xs relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="mt-0.5 hidden sm:block">My cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        <form onSubmit={handleSearch} className="lg:hidden pb-3 flex gap-2">
          <div className="flex flex-1">
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 text-sm focus:outline-none"
            />
            <button type="submit" className="bg-brand-600 text-white px-4 rounded-r-md">
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>

      <div className="hidden lg:flex bg-white border-t border-gray-200 text-sm text-gray-600">
        <div className="max-w-screen-xl mx-auto px-4 w-full flex items-center justify-between h-9">
          <div className="flex items-center gap-6">
            <Link to="/products" className="hover:text-brand-600 cursor-pointer">
              All category
            </Link>
            {navLinks.map((link) =>
              link.to ? (
                <Link key={link.label} to={link.to} className="hover:text-brand-600 cursor-pointer">
                  {link.label}
                </Link>
              ) : (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => scrollToSection(link.section, link.path)}
                  className="hover:text-brand-600 cursor-pointer"
                >
                  {link.label}
                </button>
              )
            )}
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <img src="/images/flags/usa.png" alt="EN" className="w-5 h-3" />
              English, USD
            </span>
            <Link to="/cart" className="hover:text-brand-600 cursor-pointer">
              Ship to
            </Link>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-4">
          <nav className="flex flex-col gap-3 text-sm">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)}>All category</Link>
            <Link to="/products?featured=true" onClick={() => setMenuOpen(false)}>Hot offers</Link>
            <Link to="/products?category=Clothes%20and%20wear" onClick={() => setMenuOpen(false)}>Gift boxes</Link>
            <button type="button" onClick={() => { scrollToSection('inquiry', '/'); setMenuOpen(false); }}>Projects</button>
            <Link to="/products?category=Electronics" onClick={() => setMenuOpen(false)}>Menu item</Link>
            <button type="button" onClick={() => { scrollToSection('help'); setMenuOpen(false); }}>Help</button>
            <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
            <Link to="/cart" onClick={() => setMenuOpen(false)}>My cart</Link>
            {user ? (
              <>
                {user.role === 'admin' && <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>}
                <button onClick={() => { logout(); setMenuOpen(false); }}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
