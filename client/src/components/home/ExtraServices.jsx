const services = [
  { title: 'Source from Industry Hubs', image: '/images/services/shipping-boxes.png' },
  { title: 'Customize Your Products', image: '/images/services/color-swatches.png' },
  { title: 'Fast, reliable shipping by ocean or air', image: '/images/services/air-freight.png' },
  { title: 'Product monitoring and inspection', image: '/images/services/warehouse-worker.png' },
];

export default function ExtraServices() {
  return (
    <div className="max-w-screen-xl mx-auto my-4 px-4">
      <h3 className="text-lg font-semibold mb-4">Our extra services</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {services.map((service) => (
          <div key={service.title} className="relative rounded-md overflow-hidden h-40 group cursor-pointer">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30 flex items-end p-3">
              <p className="text-white text-sm font-medium">{service.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
