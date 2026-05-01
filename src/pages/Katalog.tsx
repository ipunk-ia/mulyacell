import { motion } from 'motion/react';
import { Cpu, Phone, ArrowLeft, Search, ShoppingBag, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

interface Product {
  id: string;
  nama: string;
  kategori: string;
  harga: number;
  gambar: string;
  stok: string;
}

const categories = ["Semua", "Part HP", "Part Laptop", "Part Elektronik", "Unit HP & Laptop"];

export default function Katalog() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const prodList: Product[] = [];
      snapshot.forEach(doc => {
        prodList.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(prodList);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'products');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === "Semua" || product.kategori === activeCategory;
    const matchesSearch = product.nama.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const whatsappNumber = "6285712175646";

  const handleBeli = (namaBarang: string) => {
    const whatsappMsg = `Halo Mulyacell, saya tertarik untuk membeli:\n\n*${namaBarang}*\n\nApakah stok masih tersedia?`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="bg-slate-100 text-slate-600 p-2 rounded-lg">
                <ArrowLeft size={20} />
              </div>
              <span className="text-lg font-semibold text-slate-700 hidden sm:block">Kembali</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/admin" className="text-sm font-medium text-slate-500 hover:text-blue-600">
                Login Admin
              </Link>
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 text-white p-2 rounded-lg">
                  <Cpu size={24} />
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-800">
                  Katalog<span className="text-blue-600">.</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Katalog Produk</h1>
            <p className="text-slate-600 mt-2">Pusat penjualan sparepart dan unit elektronik terpercaya.</p>
          </div>
          
          <div className="relative w-full md:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="pl-10 pr-4 py-3 w-full md:w-72 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
              placeholder="Cari barang..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full whitespace-nowrap font-medium text-sm transition-all flex items-center gap-2 ${
                activeCategory === category 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Loader2 size={48} className="animate-spin mb-4" />
            <p className="text-lg">Memuat Katalog...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all flex flex-col h-full"
              >
                <div className="h-40 bg-slate-100 rounded-xl mb-4 border border-slate-100 overflow-hidden relative group">
                  {product.gambar ? (
                    <img 
                      src={product.gambar} 
                      alt={product.nama} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">📦</div>
                  )}
                </div>
                <div className="mb-2">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md">
                    {product.kategori}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-1 line-clamp-2">{product.nama}</h3>
                <div className={`text-sm font-medium mb-4 ${product.stok.toLowerCase().includes('kosong') ? 'text-red-500' : 'text-green-600'}`}>
                  {product.stok}
                </div>
                
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-bold text-blue-600 text-lg">Rp {product.harga.toLocaleString('id-ID')}</span>
                  <button 
                    onClick={() => handleBeli(product.nama)}
                    className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-center gap-2 font-medium"
                    title="Beli via WhatsApp"
                  >
                    <ShoppingBag size={18} />
                    <span className="sr-only sm:not-sr-only sm:text-sm">Beli</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
            <ShoppingBag size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Produk tidak ditemukan</h3>
            <p className="text-slate-500">Coba gunakan kata kunci lain atau cek kategori lainnya.</p>
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Katalog Mulyacell Ngempon. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
