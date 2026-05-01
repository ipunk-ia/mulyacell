import React, { useState, useEffect } from 'react';
import { auth, db, storage, handleFirestoreError, OperationType } from '../lib/firebase';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  query,
  orderBy
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { Package, Plus, Edit2, Trash2, LogOut, Loader2, ArrowLeft, DownloadCloud, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Product {
  id: string;
  nama: string;
  kategori: string;
  harga: number;
  gambar: string;
  stok: string;
}

const katalogProdukData = [
  { nama: "LCD iPhone 11 Original", kategori: "Part HP", harga: 850000, gambar: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=400&q=80", stok: "Tersedia" },
  { nama: "Baterai Samsung S20", kategori: "Part HP", harga: 250000, gambar: "https://images.unsplash.com/photo-1620054378734-754f9a08466e?auto=format&fit=crop&w=400&q=80", stok: "Tersedia" },
  { nama: "SSD Kingston 500GB NVMe", kategori: "Part Laptop", harga: 600000, gambar: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=400&q=80", stok: "Tersedia" },
  { nama: "RAM DDR4 8GB 3200Mhz", kategori: "Part Laptop", harga: 350000, gambar: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=400&q=80", stok: "Tersedia" },
  { nama: "iPhone 13 128GB Second Mulus", kategori: "Unit HP & Laptop", harga: 8500000, gambar: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=400&q=80", stok: "Tersedia 1 Unit" },
  { nama: "Lenovo ThinkPad T480s", kategori: "Unit HP & Laptop", harga: 4200000, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=400&q=80", stok: "Tersedia 2 Unit" },
  { nama: "Kabel Fleksibel Charger Xiaomi", kategori: "Part HP", harga: 75000, gambar: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80", stok: "Tersedia" },
  { nama: "Thermal Paste Arctic MX-4", kategori: "Part Elektronik", harga: 100000, gambar: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=400&q=80", stok: "Tersedia" }
];

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [formData, setFormData] = useState({
    nama: '',
    kategori: 'Part HP',
    harga: '',
    gambar: '',
    stok: 'Tersedia'
  });

  const categories = ["Part HP", "Part Laptop", "Part Elektronik", "Unit HP & Laptop"];

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        subscribeToProducts();
      } else {
        setProducts([]);
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  const subscribeToProducts = () => {
    setLoading(true);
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
    return unsubscribe;
  };

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login Error:", error);
      alert("Gagal login.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handlePopulateData = async () => {
    if (!window.confirm("Apakah Anda yakin ingin menambahkan data awal ke dalam katalog?")) return;
    try {
      for (const prod of katalogProdukData) {
        await addDoc(collection(db, 'products'), {
          ...prod,
          createdAt: serverTimestamp()
        });
      }
      alert("Data berhasil ditambahkan!");
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'products');
      alert("Gagal menambahkan data.");
    }
  };

  const resetForm = () => {
    setFormData({ nama: '', kategori: 'Part HP', harga: '', gambar: '', stok: 'Tersedia' });
    setIsEditing(false);
    setEditId(null);
    setImageFile(null);
  };

  const handleEdit = (product: Product) => {
    setFormData({
      nama: product.nama,
      kategori: product.kategori,
      harga: String(product.harga),
      gambar: product.gambar,
      stok: product.stok
    });
    setIsEditing(true);
    setEditId(product.id);
    setImageFile(null);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Yakin ingin menghapus produk ini?")) return;
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'products');
      alert("Gagal menghapus! Pastikan Anda adalah Admin.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.harga) {
      alert("Nama dan Harga wajib diisi");
      return;
    }
    
    if (!isEditing && !imageFile && !formData.gambar) {
       alert("Harap pilih gambar produk.");
       return;
    }

    try {
      setUploadingImage(true);
      let imageUrl = formData.gambar;
      
      // Upload new image if selected
      if (imageFile) {
        const fileRef = ref(storage, `products/${Date.now()}_${imageFile.name}`);
        const snapshot = await uploadBytes(fileRef, imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      const productData = {
        nama: formData.nama,
        kategori: formData.kategori,
        harga: Number(formData.harga),
        gambar: imageUrl,
        stok: formData.stok
      };

      if (isEditing && editId) {
        await updateDoc(doc(db, 'products', editId), productData);
      } else {
        await addDoc(collection(db, 'products'), {
          ...productData,
          createdAt: serverTimestamp()
        });
      }
      resetForm();
    } catch (error) {
      console.error("Upload/Save Error:", error);
      // Kalau error berasal dari storage (misal belum diaktifkan), kita kasih alert lebih spesifik
      if (error instanceof Error && error.message.includes('storage')) {
        alert("Gagal mengupload gambar. Pastikan Firebase Storage sudah diaktifkan di Firebase Console.");
      } else {
        alert("Gagal menyimpan data! Pastikan Anda adalah Admin dan koneksi stabil.");
      }
    } finally {
      setUploadingImage(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center max-w-sm w-full mx-4">
          <Package size={48} className="mx-auto text-blue-600 mb-6" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Admin CMS</h1>
          <p className="text-slate-600 mb-8">Masuk untuk mengelola katalog produk Mulyacell.</p>
          <button 
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors"
          >
            Masuk dengan Google
          </button>
          <div className="mt-6">
            <Link to="/" className="text-sm text-slate-500 hover:text-blue-600">
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/katalog" className="text-slate-500 hover:text-slate-800 transition">
              <ArrowLeft size={20} />
            </Link>
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-md">
                <Package size={18} />
              </div>
              <span className="font-bold text-lg hidden sm:block">Admin Katalog</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600 hidden sm:block">{user.email}</span>
            <button 
              onClick={handleLogout}
              className="text-slate-500 hover:text-red-600 transition flex items-center gap-2 p-2"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
              <h2 className="text-lg font-bold mb-6 border-b border-slate-100 pb-4">
                {isEditing ? 'Edit Produk' : 'Tambah Produk Baru'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Produk</label>
                  <input
                    type="text"
                    required
                    value={formData.nama}
                    onChange={(e) => setFormData({...formData, nama: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                    placeholder="Contoh: LCD iPhone 11 Original"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={formData.kategori}
                    onChange={(e) => setFormData({...formData, kategori: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Harga (Angka)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.harga}
                    onChange={(e) => setFormData({...formData, harga: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                    placeholder="Contoh: 850000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Status Stok</label>
                  <input
                    type="text"
                    required
                    value={formData.stok}
                    onChange={(e) => setFormData({...formData, stok: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                    placeholder="Contoh: Tersedia / Kosong"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Gambar Produk</label>
                  
                  {isEditing && formData.gambar && !imageFile && (
                    <div className="mb-3">
                      <img src={formData.gambar} alt="Preview" className="h-24 w-24 object-cover rounded-lg border border-slate-200" />
                    </div>
                  )}
                  
                  {imageFile && (
                     <div className="mb-3">
                      <div className="h-24 w-24 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 overflow-hidden">
                        <img src={URL.createObjectURL(imageFile)} alt="Preview" className="h-full w-full object-cover" />
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    <input
                      type="url"
                      value={formData.gambar}
                      onChange={(e) => {
                        setFormData({...formData, gambar: e.target.value});
                        if (e.target.value) setImageFile(null); // Clear file if URL is pasted
                      }}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition text-sm"
                      placeholder="Atau Paste URL Gambar di sini (Contoh: https://...)"
                    />
                    
                    <div className="flex items-center gap-4">
                      <div className="h-px flex-1 bg-slate-200"></div>
                      <span className="text-xs text-slate-400 font-medium uppercase">ATAU UPLOAD FILE</span>
                      <div className="h-px flex-1 bg-slate-200"></div>
                    </div>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setImageFile(e.target.files[0]);
                          setFormData({...formData, gambar: ''}); // Clear URL if file is selected
                        }
                      }}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition text-sm cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">Pilih file dari perangkat (pastikan Firebase Storage sudah aktif) atau paste link gambar.</p>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="submit"
                    disabled={uploadingImage}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:bg-blue-400"
                  >
                    {uploadingImage ? (
                      <><Loader2 size={18} className="animate-spin" /> Menyimpan...</>
                    ) : isEditing ? (
                      <><Edit2 size={18} /> Simpan</>
                    ) : (
                      <><Plus size={18} /> Tambah</>
                    )}
                  </button>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2.5 bg-slate-100 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      Batal
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* List Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                <h2 className="text-lg font-bold">Daftar Produk ({products.length})</h2>
                {products.length === 0 && !loading && (
                   <button 
                     onClick={handlePopulateData}
                     className="text-sm bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
                   >
                     <DownloadCloud size={16} />
                     Isi Data Awal
                   </button>
                )}
              </div>
              
              <div className="p-0">
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                    <Loader2 size={32} className="animate-spin mb-4" />
                    <p>Memuat Data...</p>
                  </div>
                ) : products.length === 0 ? (
                  <div className="text-center py-20 text-slate-500">
                    Belum ada produk di database.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                      <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                        <tr>
                          <th className="px-6 py-4 font-semibold">Produk</th>
                          <th className="px-6 py-4 font-semibold">Kategori</th>
                          <th className="px-6 py-4 font-semibold">Stok</th>
                          <th className="px-6 py-4 font-semibold">Harga</th>
                          <th className="px-6 py-4 font-semibold text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {products.map((product) => (
                          <tr key={product.id} className="hover:bg-slate-50/50 transition">
                            <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3">
                              {product.gambar ? (
                                <img src={product.gambar} alt={product.nama} className="w-10 h-10 object-cover rounded-md border border-slate-200" />
                              ) : (
                                <div className="w-10 h-10 bg-slate-200 rounded-md flex items-center justify-center">📷</div>
                              )}
                              {product.nama}
                            </td>
                            <td className="px-6 py-4">
                              <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-medium">
                                {product.kategori}
                              </span>
                            </td>
                            <td className={`px-6 py-4 font-medium ${product.stok.toLowerCase().includes('kosong') ? 'text-red-500' : 'text-green-600'}`}>
                              {product.stok}
                            </td>
                            <td className="px-6 py-4 font-semibold text-blue-600">
                              Rp {product.harga.toLocaleString('id-ID')}
                            </td>
                            <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                              <button 
                                onClick={() => handleEdit(product)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition inline-flex"
                                title="Edit"
                              >
                                <Edit2 size={16} />
                              </button>
                              <button 
                                onClick={() => handleDelete(product.id)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition inline-flex"
                                title="Hapus"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
