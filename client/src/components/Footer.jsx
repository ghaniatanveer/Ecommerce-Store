import { Link } from 'react-router-dom';
import { ShoppingBag, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const footerLinks = [
  { title: 'About', links: ['About Us', 'Find store', 'Categories', 'Blogs'] },
  { title: 'Partnership', links: ['About Us', 'Find store', 'Categories', 'Blogs'] },
  { title: 'Information', links: ['Help Center', 'Money Refund', 'Shipping', 'Contact us'] },
  { title: 'For users', links: [{ label: 'Login', to: '/login' }, { label: 'Register', to: '/register' }, 'Settings', 'My Orders'] },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-8">
      <div className="mx-auto px-4 py-12 max-w-screen-xl">
        <div className="grid grid-cols-2 md:grid-cols-7 gap-6">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-brand-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-brand-600">Brand</span>
            </div>
            <p className="text-gray-600 text-sm mb-6 max-w-xs">
              Best information about the company gies here but now lorem ipsum is
            </p>
            <div className="flex space-x-3">
              {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => (
                <div key={i} className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 cursor-pointer">
                  <Icon className="h-4 w-4 text-gray-600" />
                </div>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title} id={section.title === 'Information' ? 'help' : undefined} className="scroll-mt-24">
              <h3 className="font-semibold text-gray-900 mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={typeof link === 'string' ? link : link.label}>
                    {typeof link === 'string' ? (
                      <a href="#" className="text-gray-600 text-sm hover:text-brand-600">{link}</a>
                    ) : (
                      <Link to={link.to} className="text-gray-600 text-sm hover:text-brand-600">{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Get app</h3>
            <div className="flex flex-col space-y-2">
              <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="h-10 object-contain" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-10 object-contain scale-90" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-screen-xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">© 2023 Ecommerce.</p>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <img src="/images/flags/usa.png" alt="English" className="w-5 h-3" />
            <span className="text-gray-600 text-sm">English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
