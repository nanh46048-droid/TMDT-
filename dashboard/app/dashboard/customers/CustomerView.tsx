'use client';

import { useState } from 'react';
import { User, Ruler, Weight, ScanFace, Sparkles, Shirt, ChevronRight, Activity, Cpu } from 'lucide-react';

interface CustomerData {
  id: string;
  name: string;
  email: string;
  avatar: string;
  status: string;
  joinedDate: string;
  bodyMetrics: {
    height: number;
    weight: number;
    bodyType: string;
    chest: number;
    waist: number;
    hips: number;
  };
  aiSuggestions: {
    suggestedSize: string;
    suggestedStyle: string;
    aiConfidence: number;
    colors: string[];
    analysis: string;
  };
  matchedProducts: {
    id: string;
    name: string;
    category: string;
    price: number;
  }[];
}

export default function CustomerView({ data }: { data: CustomerData[] }) {
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerData>(data[0]);

  // Calculate BMI
  const heightM = selectedCustomer.bodyMetrics.height / 100;
  const bmi = (selectedCustomer.bodyMetrics.weight / (heightM * heightM)).toFixed(1);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)] animate-in fade-in duration-500">
      
      {/* ── Left Panel: Customer List ── */}
      <div className="w-full lg:w-80 bg-[#1e1e2d]/80 backdrop-blur-md rounded-2xl border border-gray-800/60 overflow-hidden flex flex-col shadow-lg">
        <div className="p-5 border-b border-gray-800/60">
          <h3 className="font-semibold text-white">Danh bạ Khách hàng</h3>
          <p className="text-xs text-gray-500 mt-1">Chọn khách hàng để xem phân tích</p>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {data.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCustomer(c)}
              className={`w-full text-left p-3 rounded-xl flex items-center justify-between transition-all ${
                selectedCustomer.id === c.id 
                ? 'bg-blue-500/10 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                  c.status === 'VIP' ? 'bg-amber-500/20 text-amber-500' :
                  c.status === 'Regular' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                }`}>
                  {c.avatar}
                </div>
                <div>
                  <p className={`text-sm font-medium ${selectedCustomer.id === c.id ? 'text-white' : 'text-gray-300'}`}>{c.name}</p>
                  <p className="text-[10px] text-gray-500">{c.email}</p>
                </div>
              </div>
              <ChevronRight size={16} className={selectedCustomer.id === c.id ? 'text-blue-500' : 'text-gray-600'} />
            </button>
          ))}
        </div>
      </div>

      {/* ── Right Panel: Profile & AI Engine ── */}
      <div className="flex-1 flex flex-col gap-5 overflow-y-auto pr-2">
        
        {/* Header Info */}
        <div className="bg-[#1e1e2d] rounded-2xl p-6 border border-gray-800/60 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                {selectedCustomer.avatar}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">{selectedCustomer.name}</h2>
                <div className="flex items-center gap-3 mt-1.5 text-xs font-medium">
                  <span className="text-gray-400">{selectedCustomer.id}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${
                    selectedCustomer.status === 'VIP' ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30' :
                    selectedCustomer.status === 'Regular' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-green-500/20 text-green-400 border border-green-500/30'
                  }`}>
                    {selectedCustomer.status}
                  </span>
                  <span className="text-gray-500">Tham gia: {new Date(selectedCustomer.joinedDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-gray-700/50 hover:bg-white/10 rounded-lg text-sm text-gray-300 transition-colors">
              <User size={16} /> Liên hệ
            </button>
          </div>
        </div>

        {/* Body Metrics & AI Engine Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Physical Profile */}
          <div className="bg-[#1e1e2d]/80 rounded-2xl p-6 border border-gray-800/60 shadow-lg flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <ScanFace size={18} className="text-indigo-400" /> Hồ Sơ Thể Chất
              </h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-black/20 p-4 rounded-xl border border-gray-800 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10 text-green-400"><Ruler size={20} /></div>
                <div>
                  <p className="text-xs text-gray-500">Chiều cao</p>
                  <p className="text-xl font-bold text-white">{selectedCustomer.bodyMetrics.height} <span className="text-xs text-gray-500 font-normal">cm</span></p>
                </div>
              </div>
              <div className="bg-black/20 p-4 rounded-xl border border-gray-800 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500"><Weight size={20} /></div>
                <div>
                  <p className="text-xs text-gray-500">Cân nặng</p>
                  <p className="text-xl font-bold text-white">{selectedCustomer.bodyMetrics.weight} <span className="text-xs text-gray-500 font-normal">kg</span></p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
               <div>
                 <div className="flex justify-between text-xs mb-1">
                   <span className="text-gray-400">Chỉ số BMI</span>
                   <span className="text-gray-200 font-medium">{bmi} (Bình thường)</span>
                 </div>
                 <div className="w-full bg-gray-800/80 rounded-full h-1.5 flex overflow-hidden">
                   <div style={{width: '20%'}} className="bg-blue-400/50"></div>
                   <div style={{width: '50%'}} className="bg-green-500"></div>
                   <div style={{width: '30%'}} className="bg-orange-500/50"></div>
                 </div>
               </div>

               <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-gray-800">
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase">Vòng ngực</p>
                    <p className="text-sm font-semibold text-gray-200 mt-0.5">{selectedCustomer.bodyMetrics.chest}cm</p>
                  </div>
                  <div className="border-l border-r border-gray-800">
                    <p className="text-[10px] text-gray-500 uppercase">Vòng eo</p>
                    <p className="text-sm font-semibold text-gray-200 mt-0.5">{selectedCustomer.bodyMetrics.waist}cm</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase">Vòng hông</p>
                    <p className="text-sm font-semibold text-gray-200 mt-0.5">{selectedCustomer.bodyMetrics.hips}cm</p>
                  </div>
               </div>
            </div>
          </div>

          {/* AI Stylist Engine */}
          <div className="relative bg-[#0f172a] rounded-2xl p-6 border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.1)] overflow-hidden">
            {/* Sci-fi background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 flex items-center gap-2">
                  <Sparkles size={18} className="text-blue-400" /> AI Stylist Engine
                </h3>
                <span className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                  <Cpu size={12} /> Confidence: {selectedCustomer.aiSuggestions.aiConfidence}%
                </span>
              </div>

              <div className="bg-black/30 backdrop-blur-md rounded-xl p-4 border border-blue-500/20 flex-1 mb-4">
                <p className="text-sm text-gray-300 leading-relaxed italic">
                  "{selectedCustomer.aiSuggestions.analysis}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-950/40 rounded-xl p-3 border border-blue-900/50">
                  <p className="text-[10px] text-blue-300 uppercase tracking-wider mb-1 flex items-center gap-1"><Shirt size={10}/> Size đề xuất</p>
                  <p className="text-2xl font-bold text-white">{selectedCustomer.aiSuggestions.suggestedSize}</p>
                </div>
                <div className="bg-blue-950/40 rounded-xl p-3 border border-blue-900/50">
                  <p className="text-[10px] text-blue-300 uppercase tracking-wider mb-1">Màu sắc ưu tiên</p>
                  <div className="flex gap-2 mt-2">
                    {selectedCustomer.aiSuggestions.colors.map((color, i) => (
                      <div key={i} className="w-6 h-6 rounded-full border border-gray-600 shadow-md" style={{backgroundColor: color}}></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* AI Suggested Products */}
        <div className="bg-[#1e1e2d]/60 rounded-2xl p-6 border border-gray-800/60 shadow-lg mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={16} className="text-amber-400" />
            <h3 className="text-md font-semibold text-white">Trang phục được AI chọn cho {selectedCustomer.name}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {selectedCustomer.matchedProducts.map((prod) => (
              <div key={prod.id} className="bg-black/20 hover:bg-black/40 transition-colors p-4 rounded-xl border border-gray-800 cursor-pointer group">
                <div className="w-full h-32 bg-gray-800/50 rounded-lg mb-3 flex items-center justify-center">
                  <Shirt size={32} className="text-gray-600 group-hover:text-amber-400 transition-colors" />
                </div>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">{prod.category}</span>
                <p className="text-sm font-medium text-gray-200 mt-0.5 truncate">{prod.name}</p>
                <p className="text-sm font-bold text-white mt-2">${prod.price}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
