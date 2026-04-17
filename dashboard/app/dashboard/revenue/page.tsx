import { ArrowUp, ArrowDown, DollarSign, Target, TrendingUp, CreditCard } from 'lucide-react';
import AreaChartWidget from '@/components/dashboard/AreaChartWidget';
import { analyticsService } from '@/modules/analytics/analyticsService';

export default async function RevenueDashboardPage() {
  const revenueData = await analyticsService.getRevenueDetails();

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Báo cáo doanh thu</h2>
          <p className="text-sm text-gray-400 mt-1">Tổng quan về tình hình kinh doanh và lợi nhuận.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[#1e1e2d] border border-gray-800 rounded-lg text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Xuất báo cáo
          </button>
          <button className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-sm font-medium text-white transition-colors shadow-[0_0_15px_rgba(34,197,94,0.3)]">
            Cập nhật dữ liệu
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Total Revenue */}
        <div className="bg-[#1e1e2d]/80 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign size={80} className="text-green-500" />
          </div>
          <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 mb-4">
            <DollarSign size={20} />
          </div>
          <p className="text-gray-400 text-sm font-medium mb-1">Tổng doanh thu</p>
          <div className="flex items-end gap-3 mb-2">
            <h3 className="text-3xl font-bold text-white">${(revenueData.totalRevenue).toLocaleString()}</h3>
            <span className="text-sm text-green-400 font-medium whitespace-nowrap flex items-center mb-1">
              <ArrowUp size={14} className="mr-0.5" /> {revenueData.growthRate}%
            </span>
          </div>
          <p className="text-xs text-gray-500">So với tháng trước</p>
        </div>

        {/* Target Revenue */}
        <div className="bg-[#1e1e2d]/80 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Target size={80} className="text-red-500" />
          </div>
          <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-500 mb-4">
            <Target size={20} />
          </div>
          <p className="text-gray-400 text-sm font-medium mb-1">Mục tiêu quý</p>
          <div className="flex items-end gap-3 mb-3">
            <h3 className="text-3xl font-bold text-white">${(revenueData.targetRevenue).toLocaleString()}</h3>
          </div>
          <div className="w-full bg-gray-800/80 rounded-full h-1.5 mb-2">
            <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${(revenueData.totalRevenue / revenueData.targetRevenue) * 100}%` }}></div>
          </div>
          <p className="text-xs text-gray-500 flex justify-between">
            <span>Tiến độ</span>
            <span className="text-gray-300 font-medium">{Math.round((revenueData.totalRevenue / revenueData.targetRevenue) * 100)}%</span>
          </p>
        </div>

        {/* Net Profit Margin */}
        <div className="bg-[#1e1e2d]/80 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrendingUp size={80} className="text-blue-500" />
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
            <TrendingUp size={20} />
          </div>
          <p className="text-gray-400 text-sm font-medium mb-1">Lợi nhuận ròng</p>
          <div className="flex items-end gap-3 mb-2">
            <h3 className="text-3xl font-bold text-white">45.2%</h3>
            <span className="text-sm text-green-400 font-medium whitespace-nowrap flex items-center mb-1">
              <ArrowUp size={14} className="mr-0.5" /> 2.1%
            </span>
          </div>
          <p className="text-xs text-gray-500">So với tháng trước</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="bg-[#1e1e2d]/80 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Dòng tiền & Lợi nhuận</h3>
              <p className="text-xs text-gray-400 mt-1">Biểu đồ doanh thu so với chi phí theo từng tháng</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
                <span className="text-gray-300">Doanh thu</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></span>
                <span className="text-gray-300">Chi phí</span>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <AreaChartWidget data={revenueData.monthlyRevenue} height={350} />
          </div>
        </div>

        {/* Breakdown & Recent Transactions */}
        <div className="flex flex-col gap-6">
          {/* Revenue By Category */}
          <div className="bg-[#1e1e2d]/80 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg flex-1">
            <h3 className="text-lg font-semibold text-white mb-6">Cơ cấu doanh thu</h3>
            <div className="space-y-4">
              {revenueData.revenueByCategory.map((category) => {
                const percentage = Math.round((category.value / revenueData.totalRevenue) * 100);
                return (
                  <div key={category.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-300 font-medium">{category.name}</span>
                      <span className="text-white">${category.value.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-800/50 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full shadow-[0_0_10px_currentColor] opacity-80" 
                        style={{ width: `${percentage}%`, backgroundColor: category.color, color: category.color }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Recent Transations */}
          <div className="bg-[#1e1e2d]/80 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg flex-1">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white">Giao dịch gần đây</h3>
              <button className="text-xs text-green-400 hover:text-green-300 font-medium">Xem tất cả</button>
            </div>
            <div className="space-y-4">
              {revenueData.recentTransactions.map((trx) => (
                <div key={trx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-800/40 transition-colors border border-transparent hover:border-gray-700/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 border border-gray-700/50">
                      <CreditCard size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-200">{trx.user}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{new Date(trx.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">${trx.amount.toLocaleString()}</p>
                    <p className={`text-[10px] font-medium uppercase mt-1 ${
                      trx.status === 'completed' ? 'text-green-400' :
                      trx.status === 'pending' ? 'text-amber-400' : 'text-red-400'
                    }`}>
                      {trx.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
