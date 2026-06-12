import { Link } from 'react-router-dom';

export default function RecommendedItems({ products = [] }) {
  return (
    <div className="max-w-screen-xl mx-auto my-4 px-4">
      <h3 className="text-lg font-semibold mb-4">Recommended items</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {products.map((product) => (
          <Link key={product._id} to={`/product/${product._id}`} className="bg-white border border-gray-200 rounded-md p-3 hover:shadow-md transition-shadow">
            <img src={product.image} alt={product.name} className="h-32 w-full object-contain mb-2" />
            <p className="text-sm font-semibold text-gray-900">${product.price.toFixed(2)}</p>
            <p className="text-xs text-gray-600 mt-1 line-clamp-2">{product.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
