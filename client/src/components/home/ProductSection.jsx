import { Link } from 'react-router-dom';

export default function ProductSection({ title, bgImage, products, bgColor = 'bg-[#e8f4fd]' }) {
  return (
    <div className={`${bgColor} rounded-md max-w-screen-xl mx-auto my-4 overflow-hidden`}>
      <div className="flex flex-col lg:flex-row">
        <div className="relative lg:w-[280px] flex-shrink-0 h-[200px] lg:h-auto">
          <img src={bgImage} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 p-6 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
            <Link to="/products" className="inline-block bg-white text-brand-600 border border-gray-300 px-4 py-1.5 rounded text-sm font-medium w-fit hover:bg-gray-50">
              Source now
            </Link>
          </div>
        </div>
        <div className="flex-1 p-4 overflow-x-auto scrollbar-hide">
          <div className="flex lg:grid lg:grid-cols-4 gap-3 min-w-[500px] lg:min-w-0">
            {products.map((product) => (
              <Link
                key={product._id || product.name}
                to={product._id ? `/product/${product._id}` : '/products'}
                className="bg-white rounded-md p-3 min-w-[130px] lg:min-w-0 hover:shadow-md transition-shadow"
              >
                <img src={product.image} alt={product.name} className="h-24 w-full object-contain mb-2" />
                <p className="text-xs text-gray-700 line-clamp-2">{product.name}</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">From USD {product.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
