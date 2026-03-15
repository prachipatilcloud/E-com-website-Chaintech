import { useState, useEffect, useMemo } from 'react';
import Fuse from 'fuse.js';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import useCart from '../hooks/useCart';

const CATEGORIES = ['All', 'Beauty', 'Fragrances', 'Furniture', 'Groceries'];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const { addToCart, isInCart } = useCart();

  const fetchProducts = () => {
    setLoading(true);
    setError('');
    fetch('https://dummyjson.com/products?limit=30&skip=0')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => {
        const mapped = data.products.map((p) => ({
          id: p.id,
          title: p.title,
          price: p.price,
          image: p.thumbnail,
          category: p.category,
        }));
        setProducts(mapped);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load products');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fuse.js fuzzy search
  const fuse = useMemo(
    () =>
      new Fuse(products, {
        keys: ['title', 'category'],
        threshold: 0.3,
        includeScore: true,
      }),
    [products]
  );

  const filteredProducts = useMemo(() => {
    let results = products;

    // Apply search
    if (searchQuery.trim()) {
      results = fuse.search(searchQuery).map((r) => r.item);
    }

    // Apply category filter
    if (activeCategory !== 'All') {
      results = results.filter(
        (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    return results;
  }, [products, searchQuery, activeCategory, fuse]);

  // Skeleton loader
  const SkeletonCard = () => (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="aspect-square bg-gray-200 skeleton-pulse" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded skeleton-pulse w-3/4" />
        <div className="h-4 bg-gray-200 rounded skeleton-pulse w-1/2" />
        <div className="h-10 bg-gray-200 rounded-lg skeleton-pulse" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-page-bg">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="font-poppins font-bold text-2xl text-navy">All Products</h1>
          <p className="font-inter text-sm text-gray-400 mt-1">Browse our collection</p>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-12 pr-4 rounded-lg border border-gray-300 font-inter text-sm focus:outline-none focus:ring-2 focus:ring-emerald/30 focus:border-emerald transition-all"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg font-inter text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-emerald text-white'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-emerald hover:text-emerald'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Error state */}
        {error && (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="font-inter text-gray-500 text-lg mb-4">{error}</p>
            <button
              onClick={fetchProducts}
              className="bg-emerald text-white font-inter font-semibold px-6 py-2.5 rounded-lg hover:bg-emerald/90 transition-all"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading state */}
        {loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Products grid */}
        {!loading && !error && (
          <>
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20">
                <p className="font-inter text-gray-400 text-lg">No products found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    image={product.image}
                    title={product.title}
                    price={product.price}
                    isAdded={isInCart(product.id)}
                    onAddToCart={() => addToCart(product)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Products;
