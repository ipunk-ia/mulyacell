import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Laptop,
  Printer,
  Star,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Cpu,
  ShoppingBag,
  MessageSquare,
  Wrench,
  ShieldCheck,
  Zap,
  Tag,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AndroidToolLogo = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 15a7 7 0 0 1 14 0" />
    <path d="M8.5 8.5L7 5" />
    <path d="M15.5 8.5L17 5" />
    <path d="M9 12v.01" strokeWidth="3" />
    <path d="M15 12v.01" strokeWidth="3" />
    <path d="M13 15l6 6" />
    <path d="M18 22l3-3" />
    <path d="M21 19l-3-3" />
    <path d="M13.5 15.5l1.5-1.5" />
    <path d="M8 20l-3 3" />
    <path d="M5 23l-2-2" />
    <path d="M6 18L3 21" />
  </svg>
);

export default function Home() {
  const [formData, setFormData] = useState({
    nama: '',
    tanggal: '',
    merk: '',
    kerusakan: ''
  });
  
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);

  const whatsappNumber = "6285712175646";
  const whatsappMsg = "Halo Mulyacell, saya mau konsultasi tentang perbaikan... ";
  const waLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMsg)}`;
  const mapsLink = "https://maps.google.com/?q=Servis+Hp+&+elektronik+Mulyacell+Ngempon";

  const handleReservasi = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedData(formData);
    setShowConfirmDialog(true);
  };

  const handleConfirmWhatsApp = () => {
    if (!submittedData) return;
    const text = `Halo Mulyacell, saya ingin melakukan reservasi servis:%0A%0A*Nama:* ${submittedData.nama}%0A*Tanggal Kedatangan:* ${submittedData.tanggal}%0A*Merk Perangkat:* ${submittedData.merk}%0A*Deskripsi Kerusakan:* ${submittedData.kerusakan}%0A%0AMohon konfirmasi jadwalnya. Terima kasih!`;
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
    setShowConfirmDialog(false);
    setFormData({ nama: '', tanggal: '', merk: '', kerusakan: '' });
    setSubmittedData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <AndroidToolLogo size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-800">
                Mulyacell<span className="text-blue-600">.</span>
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <Link
                to="/katalog"
                className="px-4 py-2 text-slate-600 font-medium hover:text-blue-600 transition-colors hidden sm:flex items-center gap-2"
              >
                <ShoppingBag size={18} />
                Katalog Produk
              </Link>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-slate-900 text-white font-medium rounded-full hover:bg-slate-800 transition-colors hidden sm:flex items-center gap-2"
              >
                <Phone size={18} />
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#3b82f6] to-[#93c5fd] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mx-auto flex items-center justify-center gap-1 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full w-max mb-8">
              <Star className="fill-yellow-400 text-yellow-400" size={16} />
              <span className="text-sm font-semibold text-blue-900">Rating 5.0 dari pelanggan Google Maps</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
              Pusat Spesialis Reparasi <br className="hidden md:block"/>
              <span className="text-blue-600">Handphone & Elektronik</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
              Rusak? Jangan khawatir. Kami perbaiki HP, Laptop, dan Printer Anda dengan cepat, rapi, dan transparan—<span className="text-slate-900 font-semibold">Bisa ditunggu & dilihat langsung!</span>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all flex items-center justify-center gap-2 text-lg"
              >
                <MessageSquare size={20} />
                Konsultasi via WhatsApp
              </a>
              <Link
                to="/katalog"
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-semibold rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all box-border flex items-center justify-center gap-2 text-lg"
              >
                <ShoppingBag size={20} />
                Lihat Katalog Produk
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white" id="layanan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Layanan Kami</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Kami menangani berbagai masalah perangkat elektronik dengan teknisi profesional.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Phone Repair (Highlighted Bestseller) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-500/20"
            >
              <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                Bestseller
              </div>
              <Smartphone size={40} className="text-blue-100 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Servis Handphone</h3>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Spesialis HP Android & iPhone. Ganti IC, baterai, LCD, software, hingga mati total. Semua digarap rapi dan cepat.
              </p>
              <ul className="space-y-3 mb-8">
                {['Perbaikan IC & Mesin', 'Ganti Baterai Original', 'Ganti LCD', 'Software & Upgrade'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-blue-50 font-medium">
                    <CheckCircle2 size={18} className="text-blue-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Laptop Repair */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-lg transition-shadow"
            >
              <Laptop size={40} className="text-slate-700 mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Servis Laptop & PC</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Menangani kerusakan hardware dan software laptop semua merk. Upgrade performa atau perbaikan mesin.
              </p>
              <ul className="space-y-3">
                {['Mati total & no display', 'Install ulang & Software', 'Upgrade RAM / SSD', 'Perbaikan Engsel & Body'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-600">
                    <CheckCircle2 size={18} className="text-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Printer Repair */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-lg transition-shadow"
            >
              <Printer size={40} className="text-slate-700 mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Servis Printer & Lainnya</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Layanan perbaikan printer error, modifikasi, hingga barang elektronik lainnya.
              </p>
              <ul className="space-y-3">
                {['Paper jam / error', 'Ganti cartridge & head', 'Infus printer', 'Elektronik rumah tangga (hubungi kami)'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-600">
                    <CheckCircle2 size={18} className="text-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mengapa Memilih Kami Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-100" id="mengapa-kami">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Kami mengedepankan kualitas pelayanan dan kepuasan pelanggan dengan standar profesional.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Wrench size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Teknisi Berpengalaman</h3>
              <p className="text-slate-600 leading-relaxed">
                Ditangani oleh teknisi ahli dan jam terbang tinggi, memastikan perbaikan yang presisi dan aman.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Pengerjaan Cepat</h3>
              <p className="text-slate-600 leading-relaxed">
                Bisa ditunggu untuk kerusakan ringan. Kami menghargai waktu Anda karena kami tau gadget itu penting.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Tag size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Harga Transparan</h3>
              <p className="text-slate-600 leading-relaxed">
                Tidak ada biaya tersembunyi. Kami akan menginformasikan estimasi biaya sebelum proses perbaikan dimulai.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Bergaransi</h3>
              <p className="text-slate-600 leading-relaxed">
                Setiap layanan dan sparepart yang kami berikan dilengkapi dengan garansi untuk kenyamanan Anda.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8 justify-between items-end mb-16">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold mb-4">Apa Kata Pelanggan Kami?</h2>
              <p className="text-slate-400">Dipercaya oleh pelanggan dengan rating sempurna 5.0 di Google Maps.</p>
            </div>
            <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-xl">
              <div className="text-4xl font-bold text-white">5.0</div>
              <div className="flex flex-col">
                <div className="flex">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={20} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-sm text-slate-400">Dari 14 Ulasan Google</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Review 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-800 p-6 rounded-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-lg">J</div>
                <div>
                  <h4 className="font-bold text-white">Jenggalot</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
                  </div>
                </div>
              </div>
              <p className="text-slate-300 italic text-sm leading-relaxed mb-4">
                "Perbaikan Iphone 14 Pro Max di bagian ic wifi bluetooth dan penggantian battery. Sangat recommended, jangan ragu untuk perbaiki/upgrade hp, laptop dan barang elektronik disini. Satu kata untuk servis sini, ISTIMEWA"
              </p>
            </motion.div>

            {/* Review 2 */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
               className="bg-slate-800 p-6 rounded-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-lg">G</div>
                <div>
                  <h4 className="font-bold text-white">Gunas tuti ayu</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
                  </div>
                </div>
              </div>
              <p className="text-slate-300 italic text-sm leading-relaxed">
                "Sudah membuktikan datang langsung ketempat service bisa ditunggu bisa lihat langsung service nya bagaimana....tidak mengecewakan pelayanan nya juga baik ramah"
              </p>
            </motion.div>

            {/* Review 3 */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="bg-slate-800 p-6 rounded-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-lg">K</div>
                <div>
                  <h4 className="font-bold text-white">Kusuma Yoga</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
                  </div>
                </div>
              </div>
              <p className="text-slate-300 italic text-sm leading-relaxed">
                "Pelayanan memuaskan, Penyambutan Yang Santun.. Mas nya ramah Tamah, Murah senyum, Humoris Dan Baik,. Bisa diajak sharing/curhat ☺️"
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section className="py-20 bg-white border-t border-slate-100" id="reservasi">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Reservasi Servis</h2>
            <p className="text-slate-600">
              Isi formulir di bawah ini untuk memesan jadwal perbaikan perangkat Anda agar tidak perlu antre lama.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm">
            <form onSubmit={handleReservasi} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="nama" className="block text-sm font-semibold text-slate-700">Nama Lengkap</label>
                  <input
                    type="text"
                    id="nama"
                    required
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Contoh: Budi Santoso"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="tanggal" className="block text-sm font-semibold text-slate-700">Tanggal Kedatangan</label>
                  <input
                    type="date"
                    id="tanggal"
                    required
                    value={formData.tanggal}
                    onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="merk" className="block text-sm font-semibold text-slate-700">Merk & Tipe Handphone / Perangkat</label>
                <input
                  type="text"
                  id="merk"
                  required
                  value={formData.merk}
                  onChange={(e) => setFormData({ ...formData, merk: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Contoh: iPhone 14 Pro Max"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="kerusakan" className="block text-sm font-semibold text-slate-700">Deskripsi Kerusakan</label>
                <textarea
                  id="kerusakan"
                  required
                  rows={4}
                  value={formData.kerusakan}
                  onChange={(e) => setFormData({ ...formData, kerusakan: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-y"
                  placeholder="Ceritakan masalah perangkat Anda secara singkat... (contoh: Layar retak, baterai cepat habis)"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare size={20} />
                Kirim Reservasi Sekarang
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Location / Action Section */}
      <section className="py-20 bg-blue-50" id="lokasi">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 p-2 sm:p-0">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-6 text-slate-900">Kunjungi Toko Kami</h2>
                
                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-full shrink-0">
                      <MapPin className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Alamat</h4>
                      <p className="text-slate-600 leading-relaxed">
                        Jl. Merpati, Ngempon, Kec. Bergas, Kabupaten Semarang, Jawa Tengah 50552<br/>
                        (RC7J+VP Ngempon)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-full shrink-0">
                      <Clock className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Jam Operasional</h4>
                      <p className="text-slate-600">
                        Buka setiap hari: 08.00 - 22.00 WIB
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-full shrink-0">
                      <Phone className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Telepon / WhatsApp</h4>
                      <p className="text-slate-600 font-medium">0857-1217-5646</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                   <a 
                    href={mapsLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-blue-600 text-white font-medium py-3 px-6 rounded-xl text-center hover:bg-blue-700 transition"
                  >
                    Buka Google Maps
                  </a>
                </div>
              </div>
              
              <div className="hidden md:block bg-slate-200 relative min-h-[400px]">
                {/* Embed Map styling mimicking */}
                <div className="absolute inset-0 w-full h-full">
                  <iframe 
                    src="https://maps.google.com/maps?q=Servis%20Hp%20%26%20elektronik%20Mulyacell%20Ngempon&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    title="Map Servis HP Mulyacell Ngempon"
                    className="grayscale hover:grayscale-0 transition-all duration-700"
                  ></iframe>
                </div>
                <div className="absolute inset-0 bg-blue-600/10 pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Dialog */}
      <AnimatePresence>
        {showConfirmDialog && submittedData && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirmDialog(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 sm:p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24} />
                  </div>
                  <button 
                    onClick={() => setShowConfirmDialog(false)}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Konfirmasi Reservasi</h3>
                <p className="text-slate-600 mb-6">
                  Periksa kembali detail reservasi Anda di bawah ini sebelum mengirim ke WhatsApp.
                </p>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4 mb-8">
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Nama</div>
                    <div className="font-medium text-slate-900">{submittedData.nama}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Tgl. Kedatangan</div>
                    <div className="font-medium text-slate-900">{submittedData.tanggal}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Perangkat/Merk</div>
                    <div className="font-medium text-slate-900">{submittedData.merk}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Kendala/Kerusakan</div>
                    <div className="font-medium text-slate-900">{submittedData.kerusakan}</div>
                  </div>
                </div>

                <div className="flex gap-3 justify-end flex-col-reverse sm:flex-row">
                  <button
                    onClick={() => {
                        setShowConfirmDialog(false);
                        setSubmittedData(null);
                    }}
                    className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors text-center"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleConfirmWhatsApp}
                    className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors text-center flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={18} />
                    Kirim ke WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-10 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center gap-2 mb-4">
             <div className="text-blue-600">
               <AndroidToolLogo size={28} />
             </div>
             <span className="text-xl font-bold tracking-tight text-slate-800">
                Mulyacell<span className="text-blue-600">.</span>
             </span>
          </div>
          <p className="text-slate-500 text-sm mb-4">
            Jl. Merpati, Ngempon, Kec. Bergas, Kabupaten Semarang, Jawa Tengah.
          </p>
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Servis Hp & Elektronik Mulyacell Ngempon. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
