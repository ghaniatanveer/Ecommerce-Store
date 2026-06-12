const deals = [
  { name: 'Smart watches', discount: '-25%', image: '/images/products/smartwatch.png' },
  { name: 'Laptops', discount: '-15%', image: '/images/products/laptop.png' },
  { name: 'GoPro cameras', discount: '-40%', image: '/images/products/camera.png' },
  { name: 'Headphones', discount: '-25%', image: '/images/products/headset.png' },
  { name: 'Canon camreras', discount: '-25%', image: '/images/products/iphone.png' },
];

function TimerBox({ values, labels }) {
  return (
    <div className="flex gap-1">
      {values.map((val, i) => (
        <div key={i} className="bg-[#606060] text-white text-center p-1 rounded w-12">
          <div className="text-xl font-bold">{val}</div>
          <div className="text-xs">{labels[i]}</div>
        </div>
      ))}
    </div>
  );
}

export default function DealsSection() {
  return (
    <div className="bg-white rounded-md shadow-sm border border-gray-200 max-w-screen-xl mx-auto my-4">
      <div className="md:hidden flex justify-between items-center px-4 pt-4">
        <div>
          <h3 className="text-xl font-bold">Deals and offers</h3>
          <p className="text-sm text-gray-500">Hygiene equipments</p>
        </div>
        <TimerBox values={['13', '34', '56']} labels={['Hour', 'Min', 'Sec']} />
      </div>

      <div className="hidden md:flex px-4 py-4">
        <div className="w-[240px] flex-shrink-0">
          <h3 className="text-xl font-bold">Deals and offers</h3>
          <p className="text-sm text-gray-500">Hygiene equipments</p>
          <div className="mt-4">
            <TimerBox values={['04', '13', '34', '56']} labels={['Days', 'Hour', 'Min', 'Sec']} />
          </div>
        </div>
        <div className="flex-1 overflow-x-auto lg:overflow-visible ml-4">
          <div className="flex lg:grid lg:grid-cols-5 gap-2 min-w-[640px] lg:min-w-0">
            {deals.map((deal) => (
              <div key={deal.name} className="min-w-[160px] lg:min-w-0 border-l border-gray-200 p-3 flex flex-col items-center">
                <img src={deal.image} alt={deal.name} className="h-24 object-contain mb-2" />
                <h4 className="text-sm font-medium text-center">{deal.name}</h4>
                <span className="mt-1 px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs font-medium">{deal.discount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="md:hidden overflow-x-auto border-t border-gray-200 mt-4 pl-2 pb-2 scrollbar-hide">
        <div className="flex gap-3">
          {deals.map((deal) => (
            <div key={deal.name} className="min-w-[140px] p-3 flex flex-col items-center border-r border-gray-200">
              <img src={deal.image} alt={deal.name} className="h-20 object-contain mb-2" />
              <h4 className="text-sm font-medium text-center">{deal.name}</h4>
              <span className="mt-1 px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs">{deal.discount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
