import { Download, Filter, CalendarDays, Activity, RefreshCcw, Eye, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import BarChartWidget from '@/components/dashboard/BarChartWidget';
import { analyticsService } from '@/modules/analytics/analyticsService';

export default async function ReportsPage() {
  const reportsData = await analyticsService.getReportsData();

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Báo cáo & Phân tích</h2>
          <p className="text-sm text-gray-400 mt-1">Quản lý và xuất các dữ liệu báo cáo chuyên sâu.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="flex items-center gap-2 px-3 py-2 bg-[#1e1e2d] border border-gray-800 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
            <CalendarDays size={16} className="text-gray-500" />
            30 ngày qua
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-[#1e1e2d] border border-gray-800 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
            <Filter size={16} className="text-gray-500" />
            Lọc báo cáo
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium text-white transition-colors shadow-[0_0_15px_rgba(37,99,235,0.3)]">
            <Download size={16} />
            Tải File CSV
          </button>
        </div>
      </div>

      {/* ── Summary Metrics ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1e1e2d]/60 backdrop-blur-md rounded-xl p-5 border border-gray-800/40 hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Lượt truy cập</p>
            <Eye size={16} className="text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{(reportsData.metrics.totalTraffic).toLocaleString()}</p>
          <p className="text-xs text-green-400 flex items-center gap-1">↑ 12% so với tháng trước</p>
        </div>

        <div className="bg-[#1e1e2d]/60 backdrop-blur-md rounded-xl p-5 border border-gray-800/40 hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Tỷ lệ chuyển đổi</p>
            <Activity size={16} className="text-green-400" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{reportsData.metrics.conversionRate}%</p>
          <p className="text-xs text-green-400 flex items-center gap-1">↑ 0.5% so với tháng trước</p>
        </div>

        <div className="bg-[#1e1e2d]/60 backdrop-blur-md rounded-xl p-5 border border-gray-800/40 hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Tỷ lệ hoàn hàng</p>
            <RefreshCcw size={16} className="text-red-400" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{reportsData.metrics.returnRate}%</p>
          <p className="text-xs text-red-400 flex items-center gap-1">↓ Âm mục tiêu -0.2%</p>
        </div>

        <div className="bg-[#1e1e2d]/60 backdrop-blur-md rounded-xl p-5 border border-gray-800/40 hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">TG phiên TB</p>
            <Clock size={16} className="text-purple-400" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{reportsData.metrics.avgSessionDuration}</p>
          <p className="text-xs text-gray-500 flex items-center gap-1">Ổn định</p>
        </div>
      </div>

      {/* ── Main content (Chart & Table) ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Reports Table */}
        <div className="bg-[#1e1e2d]/80 backdrop-blur-md rounded-2xl border border-gray-800/60 shadow-lg xl:col-span-2 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-800/60 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Danh sách báo cáo</h3>
              <p className="text-xs text-gray-400 mt-1">Các báo cáo được xuất gần đây nhất</p>
            </div>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#151521]/50 text-xs text-gray-400 font-medium uppercase border-b border-gray-800/60">
                <tr>
                  <th className="px-6 py-4 font-semibold tracking-wider">Tên báo cáo</th>
                  <th className="px-6 py-4 font-semibold tracking-wider">Ngày xuất</th>
                  <th className="px-6 py-4 font-semibold tracking-wider">Phân loại</th>
                  <th className="px-6 py-4 font-semibold tracking-wider">Trạng thái</th>
                  <th className="px-6 py-4 text-right font-semibold tracking-wider">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {reportsData.recentReports.map((report) => (
                  <tr key={report.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center text-blue-400">
                          <FileText size={16} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-200 group-hover:text-blue-400 transition-colors">{report.name}</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">{report.id} • {report.author}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-400">{new Date(report.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700/50">
                        {report.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        {report.status === 'Hoàn thành' && <CheckCircle2 size={14} className="text-green-500" />}
                        {report.status === 'Đang xử lý' && <Clock size={14} className="text-amber-500" />}
                        {report.status === 'Lỗi' && <AlertCircle size={14} className="text-red-500" />}
                        <span className={`text-xs font-medium ${
                          report.status === 'Hoàn thành' ? 'text-green-400' :
                          report.status === 'Đang xử lý' ? 'text-amber-400' : 'text-red-400'
                        }`}>
                          {report.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-xs text-blue-400 hover:text-blue-300 font-medium px-3 py-1.5 rounded bg-blue-500/10 hover:bg-blue-500/20 transition-colors">
                        Chi tiết
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Campaign Performance Bar Chart */}
        <div className="bg-[#1e1e2d]/80 backdrop-blur-md rounded-2xl p-6 border border-gray-800/60 shadow-lg flex flex-col">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white">Hiệu suất Chiến dịch</h3>
            <p className="text-xs text-gray-400 mt-1">So sánh chi phí (Spend) / Doanh thu (Revenue)</p>
          </div>
          
          <div className="flex items-center gap-4 text-xs font-medium mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span>
              <span className="text-gray-300">Doanh thu</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
              <span className="text-gray-300">Chi phí</span>
            </div>
          </div>

          <div className="flex-1 min-h-[300px]">
             <BarChartWidget data={reportsData.campaignPerformance} />
          </div>
        </div>

      </div>
    </div>
  );
}
