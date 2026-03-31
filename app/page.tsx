"use client";

import React, { useState } from 'react';

/**
 * Ürün tipi tanımı
 */
interface Product {
  id: number;
  name: string;
  category: string;
  rating: number;
  oldPrice: number;
  price: number;
  image: string;
}

export default function KumanStore() {
  const [cartCount, setCartCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  /**
   * Sepete ekleme işlemi
   */
  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  /**
   * Mock Ürün Listesi
   */
  const products: Product[] = [
    {
      id: 1,
      name: "UltraVision Pro Akıllı Saat",
      category: "Giyilebilir Teknoloji",
      rating: 4.9,
      oldPrice: 4299,
      price: 2899,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 2,
      name: "SoundMaster Wireless Kulaklık",
      category: "Ses Sistemleri",
      rating: 4.8,
      oldPrice: 1899,
      price: 1249,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 3,
      name: "X-Phone 15 Pro Max 256GB Platinum",
      category: "Akıllı Telefonlar",
      rating: 4.9,
      oldPrice: 89999,
      price: 74999,
      image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 4,
      name: "Creator G15 Oyun Laptopu",
      category: "Bilgisayar",
      rating: 4.7,
      oldPrice: 45999,
      price: 38499,
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 5,
      name: "Focus Lens 4K Aksiyon Kamerası",
      category: "Kamera & Fotoğraf",
      rating: 4.5,
      oldPrice: 6499,
      price: 5199,
      image: "https://images.unsplash.com/photo-1526170315870-ef6876b84732?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 6,
      name: "ZenTab Pro 12.9\" Tablet",
      category: "Tablet",
      rating: 4.8,
      oldPrice: 22999,
      price: 19499,
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 7,
      name: "Smart Coffee Pro Makinesi",
      category: "Ev Aletleri",
      rating: 4.6,
      oldPrice: 3299,
      price: 2499,
      image: "https://images.unsplash.com/photo-1520970014086-2208d157c9e2?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 8,
      name: "NightRider RGB Klavye",
      category: "Oyuncu Ekipmanları",
      rating: 4.7,
      oldPrice: 1599,
      price: 999,
      image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-8">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group shrink-0">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white transform group-hover:rotate-6 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"></path><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-8"></path><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"></path><path d="M2 7h20"></path><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"></path></svg>
            </div>
            <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-indigo-700 to-indigo-500 bg-clip-text text-transparent">
              KumanStore
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative group hidden md:block">
            <input 
              type="text" 
              placeholder="Ürün, kategori veya marka ara..." 
              className="w-full bg-slate-100 border-none rounded-2xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-indigo-600 transition-all outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:text-indigo-600 font-semibold transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <span className="hidden sm:inline">Giriş Yap</span>
            </button>
            <button className="relative p-3 bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 rounded-2xl transition-all group">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white ring-4 ring-white animate-in zoom-in duration-300">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        
        {/* HERO BANNER */}
        <section className="relative rounded-[2rem] overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-800 to-violet-700"></div>
          
          {/* Süsleme Elementleri */}
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
             <svg width="240" height="240" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
             </svg>
          </div>

          <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 flex flex-col items-start gap-6 max-w-2xl">
            <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-bold tracking-wider uppercase">
              Sezon Fırsatı
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Büyük Bahar İndirimleri <br />
              <span className="text-indigo-200">%40'a Varan</span> Fırsatlar
            </h2>
            <p className="text-indigo-50 text-lg md:text-xl font-medium max-w-md">
              Teknolojiden modaya, ev aletlerinden aksesuarlara kadar binlerce üründe geçerli dev indirimleri kaçırmayın.
            </p>
            <button className="mt-4 px-8 py-4 bg-white text-indigo-700 rounded-2xl font-black text-lg shadow-xl shadow-indigo-900/20 hover:bg-indigo-50 hover:scale-105 active:scale-95 transition-all">
              Alışverişe Başla
            </button>
          </div>

          {/* Banner Image Mockup - Right Side */}
          <div className="absolute right-0 bottom-0 top-0 hidden lg:flex items-center justify-center w-1/2 p-12 grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500">
             <img 
               src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=800" 
               alt="Sneakers" 
               className="w-full h-full object-cover rounded-2xl rotate-3 group-hover:rotate-0 transition-transform duration-700 shadow-2xl"
             />
          </div>
        </section>

        {/* SERVICES/TRUST BAR */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "✈️", title: "Ücretsiz Kargo", sub: "150 TL üzeri siparişlerde" },
            { icon: "🔄", title: "Kolay İade", sub: "14 gün içinde değişim" },
            { icon: "🛡️", title: "Güvenli Ödeme", sub: "%100 SSL sertifikalı" },
            { icon: "📞", title: "7/24 Destek", sub: "Müşteri hizmetleri" },
          ].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl flex items-center gap-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-3xl">{item.icon}</span>
              <div>
                <h4 className="font-bold text-slate-800 text-sm whitespace-nowrap">{item.title}</h4>
                <p className="text-xs text-slate-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </section>

        {/* PRODUCT GRID */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-black text-slate-900">Çok Satanlar</h3>
              <p className="text-slate-500 font-medium">Haftanın en çok tercih edilen ürünleri</p>
            </div>
            <button className="text-indigo-600 font-bold hover:underline">Tümünü Gör</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div 
                key={product.id} 
                className="group bg-white rounded-3xl border border-slate-100 p-4 relative flex flex-col transition-all duration-300 hover:shadow-[0_20px_50px_rgba(249,115,22,0.1)] hover:-translate-y-2"
              >
                {/* Image Wrap */}
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50 mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Badge */}
                  <div className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-tighter">
                    Popüler
                  </div>
                  {/* Wishlist Button */}
                  <button className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur hover:bg-white rounded-full text-slate-400 hover:text-red-500 transition-colors shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                  </button>
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col">
                  <span className="text-xs font-bold text-indigo-500/80 mb-1 uppercase tracking-widest">{product.category}</span>
                  <h4 className="font-bold text-slate-800 line-clamp-2 mb-2 group-hover:text-indigo-700 transition-colors">
                    {product.name}
                  </h4>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill={i < 4 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-400">({product.rating})</span>
                  </div>

                  {/* Price Area */}
                  <div className="mt-auto flex items-end justify-between">
                    <div>
                      <div className="text-xs text-slate-400 line-through font-medium leading-none mb-1">
                        ₺{product.oldPrice.toLocaleString('tr-TR')}
                      </div>
                      <div className="text-2xl font-black text-slate-900 leading-none">
                        ₺{product.price.toLocaleString('tr-TR')}
                      </div>
                    </div>
                    
                    {/* Add to Cart Button */}
                    <button 
                      onClick={addToCart}
                      className="p-3 bg-slate-900 text-white rounded-2xl hover:bg-indigo-600 hover:rotate-3 active:scale-90 transition-all shadow-lg shadow-slate-900/10"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROMOTION SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden group">
              <div className="relative z-10 flex flex-col items-start gap-4">
                 <h4 className="text-3xl font-black">Kulaklıklarda <br /> <span className="text-indigo-400">Gece Fırsatı</span></h4>
                 <p className="text-slate-400 max-w-xs">Bluetooth kulaklıklarda sepette ek %10 indirim fırsatını kaçırmayın.</p>
                 <button className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition-all mt-2">İncele</button>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=400" 
                alt="Headphones"
                className="absolute right-[-20px] bottom-[-20px] w-1/2 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 pointer-events-none"
              />
           </div>
           
           <div className="bg-indigo-50 rounded-[2.5rem] p-8 md:p-12 text-slate-900 relative overflow-hidden group border border-indigo-100">
              <div className="relative z-10 flex flex-col items-start gap-4">
                 <h4 className="text-3xl font-black">Yeni Gelenler <br /> <span className="text-indigo-700">Keşfet</span></h4>
                 <p className="text-slate-600 max-w-xs">En son teknoloji trendlerini ilk siz deneyimleyin.</p>
                 <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all mt-2">Hemen Bak</button>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=400" 
                alt="Phone"
                className="absolute right-[-20px] bottom-[-20px] w-1/2 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 pointer-events-none rotate-12"
              />
           </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 mt-20 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-indigo-700">KumanStore</h1>
            <p className="text-slate-500 text-sm leading-relaxed">
              Türkiye'nin en yenilikçi e-ticaret platformu olarak, en kaliteli ürünleri en uygun fiyatlarla sizlere ulaştırıyoruz.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </div>
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </div>
            </div>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-slate-800">Kurumsal</h5>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Hakkımızda</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Kampanyalar</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Banka Hesapları</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">İletişim</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-slate-800">Müşteri Hizmetleri</h5>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">SSS</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Güvenli Alışveriş</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">İade ve Değişim</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Kargo Takip</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-slate-800">Hesabım</h5>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Profilim</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Siparişlerim</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Favorilerim</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Destek Talebi</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-xs font-semibold uppercase tracking-widest">
          <p>© 2026 KumanStore - Tüm Hakları Saklıdır.</p>
          <div className="flex gap-4 grayscale opacity-50">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4" />
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM NAV */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between z-50">
        <button className="flex flex-col items-center gap-1 text-indigo-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <span className="text-[10px] font-bold">Ana Sayfa</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
          <span className="text-[10px] font-bold">Ara</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          <span className="text-[10px] font-bold">Profil</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 relative">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>
          {cartCount > 0 && (
            <span className="absolute -top-1 right-0 bg-indigo-600 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
          <span className="text-[10px] font-bold">Sepetim</span>
        </button>
      </div>

    </div>
  );
}
