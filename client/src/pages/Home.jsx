import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Newsletter from '../components/Newsletter';
import HeroBanner from '../components/home/HeroBanner';
import UserPanel from '../components/home/UserPanel';
import DealsSection from '../components/home/DealsSection';
import ProductSection from '../components/home/ProductSection';
import InquirySection from '../components/home/InquirySection';
import RecommendedItems from '../components/home/RecommendedItems';
import ExtraServices from '../components/home/ExtraServices';
import SuppliersByRegion from '../components/home/SuppliersByRegion';
import { getProducts } from '../services/api';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [homeProducts, setHomeProducts] = useState([]);
  const [electronics, setElectronics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // All products + images are public — same for guest, login, register, admin
    getProducts({ limit: 100 })
      .then((res) => {
        const all = res.data.products;
        const home = all.filter((p) => p.category === 'Home interiors');
        const elec = all.filter((p) => p.category === 'Consumer electronics');
        setFeatured(all);
        setHomeProducts(home.length ? home.slice(0, 8) : all.slice(0, 8));
        setElectronics(elec.length ? elec.slice(0, 8) : all.slice(8, 16));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="w-full lg:px-4 lg:pt-4">
        <div className="bg-white lg:rounded-lg shadow-sm p-0 lg:p-6 lg:mb-4 max-w-screen-xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:gap-4">
            <div className="w-full lg:flex-1 lg:px-2">
              <HeroBanner />
            </div>
            <div className="w-full lg:w-[220px]">
              <UserPanel />
            </div>
          </div>
        </div>
      </main>

      <div className="px-4">
        <DealsSection />
      </div>

      {!loading && (
        <>
          <ProductSection title="Home and outdoor" bgImage="/images/home-interior-2.png" products={homeProducts} bgColor="bg-[#e8f4fd]" />
          <ProductSection title="Consumer electronics and gadgets" bgImage="/images/products/tech-gadgets.png" products={electronics} bgColor="bg-[#f0e6ff]" />
        </>
      )}

      <div className="px-4">
        <InquirySection />
      </div>

      {!loading && <RecommendedItems products={featured} />}
      <ExtraServices />
      <SuppliersByRegion />
      <Newsletter />
      <Footer />
    </div>
  );
}
