import { useState } from 'react';
import SectionHeader from '../components/SectionHeader.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { productsData } from '../data/productsData.js';

const CATEGORIES = ['All', 'Coffee Beans', 'Cafe Supplies', 'Equipment & Leasing'];

function CatalogPage({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? productsData
      : productsData.filter((item) => item.category === selectedCategory);

  return (
    <section className="py-5 caution-panel-dark">
      <div className="container">
        {/* ...header & filter buttons... */}
        <div className="row g-4">
          {filteredProducts.map((product) => (
            <div className="col-md-6 col-lg-4" key={product.id}>
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CatalogPage;