"use client";
import { useState, useEffect } from "react";
import { MapPin, Star, Search, MessageCircle, Scissors, User, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase"; // Pastikan sudah buat file ini

export default function CukurInApp() {
  const [barbers, setBarbers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // AMBIL DATA DARI SUPABASE
  useEffect(() => {
    async function fetchBarbers() {
      const { data, error } = await supabase.from('barbers').select('*');
      if (data) {
        setBarbers(data);
      } else {
        console.error(error);
      }
      setLoading(false);
    }
    fetchBarbers();
  }, []);

  const handleBooking = (barber: any) => {
    const message = `Halo ${barber.name}, saya mau booking cukur via CukurIn. Apakah slot tersedia?`;
    const url = `https://wa.me/${barber.wa}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center font-sans">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative pb-20">
        
        {/* HEADER */}
        <div className="bg-orange-600 p-6 rounded-b-3xl shadow-lg sticky top-0 z-10">
            <div className="flex justify-between items-center text-white mb-4">
                <div>
                    <p className="text-xs opacity-80">Lokasi Kamu</p>
                    <div className="flex items-center gap-1 font-bold">
                        <MapPin size={16}/> Pettarani, MKS
                    </div>
                </div>
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <User size={20}/>
                </div>
            </div>

            <div className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm">
                <Search size={20} className="text-gray-400"/>
                <input 
                    type="text" 
                    placeholder="Cari tukang cukur..." 
                    className="w-full outline-none text-gray-700 text-sm font-medium"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
        </div>

        {/* CONTENT */}
        <div className="px-4 py-6">
            <h2 className="font-bold text-gray-800 mb-4 text-lg">Mitra Terdekat 🔥</h2>
            
            {loading ? (
                <div className="flex flex-col items-center justify-center py-10 text-gray-400">
                    <Loader2 className="animate-spin mb-2" size={30}/>
                    <p className="text-xs">Mencari Tukang Cukur...</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {barbers.filter(b => b.name.toLowerCase().includes(search.toLowerCase())).map((barber) => (
                        <div key={barber.id} className="bg-white border border-gray-100 rounded-2xl p-3 shadow-sm hover:shadow-md transition-all flex gap-4">
                            <img src={barber.image} alt={barber.name} className="w-20 h-20 rounded-xl object-cover bg-gray-200"/>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-gray-800 text-sm">{barber.name}</h3>
                                    <div className="flex items-center gap-1 text-xs font-bold text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded-md">
                                        <Star size={12} fill="currentColor"/> {barber.rating}
                                    </div>
                                </div>
                                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                                    <MapPin size={12}/> {barber.location}
                                </p>
                                <div className="mt-3 flex justify-between items-center">
                                    <span className="font-bold text-orange-600 text-sm">Rp {barber.price.toLocaleString('id-ID')}</span>
                                    <button onClick={() => handleBooking(barber)} className="px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-lg flex items-center gap-1 hover:bg-gray-800">
                                        Booking <MessageCircle size={12}/>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>

        {/* BOTTOM NAV */}
        <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 p-3 flex justify-around items-center text-gray-400 text-xs font-medium z-50">
            <div className="flex flex-col items-center text-orange-600"><Scissors size={24}/><span>Home</span></div>
            <div className="flex flex-col items-center hover:text-orange-600"><MessageCircle size={24}/><span>Chat</span></div>
            <div className="flex flex-col items-center hover:text-orange-600"><User size={24}/><span>Akun</span></div>
        </div>

      </div>
    </div>
  );
}