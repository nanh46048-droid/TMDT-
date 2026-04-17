import { Users, Ruler, Weight, Download } from 'lucide-react';
import { analyticsService } from '@/modules/analytics/analyticsService';
import DemographicsChart from '@/components/dashboard/DemographicsChart';

export default async function CustomersPage() {
  const data = await analyticsService.getCustomerDemographics();

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      
      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Thống kê Khách hàng</h2>
          <p className="text-sm text-gray-400 mt-1">Dữ liệu tổng hợp về thể trạng của tập khách hàng.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#1e1e2d] border border-gray-800 rounded-lg text-sm font-medium text-gray-300 hover:text-white transition-colors">
          <Download size={16} /> Xuất dữ liệu
        </button>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#1e1e2d]/60 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg flex items-center gap-4 hover:border-blue-500/30 transition-colors">
          <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-1">Tổng khách hàng</p>
            <p className="text-3xl font-bold text-white">{data.kpis.totalCustomers.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-[#1e1e2d]/60 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg flex items-center gap-4 hover:border-green-500/30 transition-colors">
          <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
            <Ruler size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-1">Chiều cao TB</p>
            <p className="text-3xl font-bold text-white">{data.kpis.avgHeight} <span className="text-lg text-gray-500 font-medium">cm</span></p>
          </div>
        </div>

        <div className="bg-[#1e1e2d]/60 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg flex items-center gap-4 hover:border-amber-500/30 transition-colors">
          <div className="w-14 h-14 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
            <Weight size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-1">Cân nặng TB</p>
            <p className="text-3xl font-bold text-white">{data.kpis.avgWeight} <span className="text-lg text-gray-500 font-medium">kg</span></p>
          </div>
        </div>
      </div>

      {/* ── Charts ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Height Distribution */}
        <div className="bg-[#1e1e2d]/80 rounded-2xl p-6 border border-gray-800/60 shadow-lg">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white">Phân bổ Chiều cao</h3>
            <p className="text-xs text-gray-400 mt-1">Biểu đồ thể hiện số lượng khách hàng theo từng nhóm chiều cao (cm)</p>
          </div>
          <DemographicsChart data={data.heightDistribution} color="#10b981" height={280} />
        </div>

        {/* Weight Distribution */}
        <div className="bg-[#1e1e2d]/80 rounded-2xl p-6 border border-gray-800/60 shadow-lg">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white">Phân bổ Cân nặng</h3>
            <p className="text-xs text-gray-400 mt-1">Biểu đồ thể hiện số lượng khách hàng theo từng nhóm cân nặng (kg)</p>
          </div>
          <DemographicsChart data={data.weightDistribution} color="#f59e0b" height={280} />
        </div>

      </div>

      {/* ── Recent Customers Table ── */}
      <div className="bg-[#1e1e2d]/80 rounded-2xl border border-gray-800/60 shadow-lg overflow-hidden flex flex-col">
        <div className="p-6 border-b border-gray-800/60">
           <h3 className="text-lg font-semibold text-white">Danh sách khách hàng (Trích xuất)</h3>
           <p className="text-xs text-gray-400 mt-1">Một số mẫu khách hàng với các chỉ số thu thập được, có thể click "Xem tất cả" để mở rộng.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#151521]/50 text-xs text-gray-400 font-medium uppercase border-b border-gray-800/60">
              <tr>
                <th className="px-6 py-4 font-semibold tracking-wider">Mã Khách Hàng</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Họ & Tên</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Chiều cao (cm)</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Cân nặng (kg)</th>
                <th className="px-6 py-4 text-right font-semibold tracking-wider">Chỉ số BMI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {data.recentCustomers.map((c) => {
                const heightM = c.height / 100;
                const bmi = (c.weight / (heightM * heightM)).toFixed(1);
                const bmiNum = parseFloat(bmi);
                
                return (
                  <tr key={c.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4 text-blue-400 font-medium">{c.id}</td>
                    <td className="px-6 py-4 font-medium text-gray-200">{c.name}</td>
                    <td className="px-6 py-4 text-green-400">{c.height}</td>
                    <td className="px-6 py-4 text-amber-400">{c.weight}</td>
                    <td className="px-6 py-4 text-right">
                       <span className={`inline-flex px-2 py-1 rounded text-xs font-medium border ${
                          bmiNum < 18.5 ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                          bmiNum > 25 ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
                          'bg-green-500/10 text-green-400 border-green-500/20'
                       }`}>
                          {bmi}
                       </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
