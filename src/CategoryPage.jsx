import { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from './components/ProductCard';

const API_BASE = 'https://rc-thrift-backend-production.up.railway.app';

export default function CategoryPage() {
  const { id } = useParams(); // 'cowok' atau 'cewek' dari URL
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE}/api/products`)
      .then(res => {
        // Saring sesuai kategori di URL (backend sudah mengurutkan terbaru di atas)
        setProducts(res.data.filter(p => p.category === id));
      })
      .catch(err => console.error("Error fetching data:", err));
  }, [id]);

  const handleBeliWhatsApp = (product) => {
    const noWA = "6281297439419";
    const link = `${API_BASE}/share/${product.id}`;
    const pesan = `Halo Kak, saya mau pesan koleksi ${id}: ${product.name}. Apakah masih ready?\n\n${link}`;
    window.open(`https://wa.me/${noWA}?text=${encodeURIComponent(pesan)}`, '_blank');
  };

  return (
    <div className="marketplace-bg">
      <header className="mp-header">
        <div className="header-flex">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#18181b', fontWeight: 'bold' }}>
            <ArrowLeft size={20} /> Kembali ke Beranda
          </Link>
        </div>
      </header>

      <main className="mp-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <div className="section-header">
          <h3 style={{ textTransform: 'uppercase' }}>Koleksi {id}</h3>
        </div>

        <div className="product-grid">
          {products.length === 0 ? (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '20px' }}>Belum ada barang di kategori ini.</p>
          ) : (
            products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onBuy={handleBeliWhatsApp}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}