const regions = [
  { flag: '/images/flags/uae.png', country: 'Arabic Emirates', shop: 'shopname.ae' },
  { flag: '/images/flags/australia.png', country: 'Australia', shop: 'shopname.ae' },
  { flag: '/images/flags/usa.png', country: 'United States', shop: 'shopname.ae' },
  { flag: '/images/flags/russia.png', country: 'Russia', shop: 'shopname.ru' },
  { flag: '/images/flags/italy.png', country: 'Italy', shop: 'shopname.it' },
  { flag: '/images/flags/denmark.png', country: 'Denmark', shop: 'denmark.com.dk' },
  { flag: '/images/flags/france.png', country: 'France', shop: 'shopname.com.fr' },
  { flag: '/images/flags/china.png', country: 'China', shop: 'shopname.ae' },
  { flag: '/images/flags/uk.png', country: 'Great Britain', shop: 'shopname.co.uk' },
];

export default function SuppliersByRegion() {
  return (
    <div className="max-w-screen-xl mx-auto my-4 px-4">
      <h3 className="text-lg font-semibold mb-4">Suppliers by region</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {regions.map((region, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-md p-3 flex items-center gap-3 hover:shadow-sm cursor-pointer">
            <img src={region.flag} alt={region.country} className="w-8 h-5 object-cover rounded-sm" />
            <div>
              <p className="text-sm font-medium text-gray-800">{region.country}</p>
              <p className="text-xs text-gray-500">{region.shop}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
