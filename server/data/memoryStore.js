import { initialProducts } from './productsData.js';

let products = initialProducts.map((p) => ({ ...p }));
let nextId = products.length + 1;

const matches = (product, { search, category, featured }) => {
  if (category && category !== 'all' && product.category !== category) return false;
  if (featured === 'true' && !product.featured) return false;
  if (search) {
    const q = search.toLowerCase();
    const hay = `${product.name} ${product.category} ${product.description || ''}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
};

export const memoryStore = {
  getAll(query = {}) {
    const { page = 1, limit = 12 } = query;
    const filtered = products.filter((p) => matches(p, query));
    const skip = (Number(page) - 1) * Number(limit);
    const sliced = filtered.slice(skip, skip + Number(limit));
    return {
      products: sliced,
      total: filtered.length,
      page: Number(page),
      pages: Math.ceil(filtered.length / Number(limit)) || 1,
    };
  },

  getById(id) {
    return products.find((p) => p._id === id) || null;
  },

  create(data) {
    const product = { _id: String(nextId++), ...data };
    products.push(product);
    return product;
  },

  update(id, data) {
    const index = products.findIndex((p) => p._id === id);
    if (index === -1) return null;
    products[index] = { ...products[index], ...data, _id: id };
    return products[index];
  },

  delete(id) {
    const index = products.findIndex((p) => p._id === id);
    if (index === -1) return null;
    const [removed] = products.splice(index, 1);
    return removed;
  },
};
