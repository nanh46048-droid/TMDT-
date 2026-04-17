import { ArrowUp, ArrowDown, MapPin } from 'lucide-react';
import LineChartWidget from '@/components/dashboard/LineChartWidget';
import GaugeChartWidget from '@/components/dashboard/GaugeChartWidget';
import ProgressBar from '@/components/dashboard/ProgressBar';
import { analyticsService } from '@/modules/analytics/analyticsService';

export default async function AdminDashboardPage() {
  const kpi = await analyticsService.getKpiSummary();
  const charts = await analyticsService.getChartData();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

      {/* ── CỘT 1: Total Sales ── */}
      <div className="flex flex-col gap-4">

        {/* Total Sales KPI */}
        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-3">Total sales</p>
          <p className="text-4xl font-bold text-white">${kpi.totalSales.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-1 mb-2">Today</p>
          <p className="text-xs text-green-400 flex items-center gap-1">
            <ArrowUp size={11} /> $229 vs same day last week
          </p>
        </div>

        {/* Sales volume chart */}
        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40 flex-1">
          <div className="flex justify-between items-center mb-3">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-widest">Sales volume</p>
            <div className="flex gap-3 text-[10px] text-gray-500">
              <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-blue-500 inline-block rounded" /> this month</span>
              <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-amber-400 inline-block rounded" /> last month</span>
            </div>
          </div>
          <LineChartWidget data={charts.salesVolume} height={130} />
        </div>

        {/* Sales by location */}
        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-4">Sales by location</p>
          <div className="space-y-3 text-sm">
            {[
              { country: 'United States', amount: '$15.1K' },
              { country: 'Canada', amount: '$3.6K' },
              { country: 'UK', amount: '$1.8K' },
            ].map((row) => (
              <div key={row.country} className="flex justify-between items-center text-gray-300">
                <span className="flex items-center gap-1.5"><MapPin size={11} className="text-gray-500" />{row.country}</span>
                <span className="font-semibold text-white">{row.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CỘT 2: Orders ── */}
      <div className="flex flex-col gap-4">

        {/* Orders KPI */}
        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-3">Orders</p>
          <p className="text-4xl font-bold text-white">{kpi.totalOrders}</p>
          <p className="text-xs text-gray-500 mt-1 mb-2">Today</p>
          <p className="text-xs text-green-400 flex items-center gap-1">
            <ArrowUp size={11} /> 8 vs same day last week
          </p>
        </div>

        {/* Order volume chart */}
        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40 flex-1">
          <div className="flex justify-between items-center mb-3">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-widest">Order volume</p>
            <div className="flex gap-3 text-[10px] text-gray-500">
              <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-blue-500 inline-block rounded" /> this month</span>
              <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-amber-400 inline-block rounded" /> last month</span>
            </div>
          </div>
          <LineChartWidget data={charts.orderVolume} height={130} />
        </div>

        {/* Orders by channel */}
        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-4">Orders by channel</p>
          <div className="space-y-4">
            <ProgressBar label="Marketplace" value={123} total={324} colorClass="bg-blue-500" />
            <ProgressBar label="Shop" value={102} total={324} colorClass="bg-blue-400" />
            <ProgressBar label="Store" value={99} total={324} colorClass="bg-blue-300" />
          </div>
        </div>
      </div>

      {/* ── CỘT 3: Net Profit + Gauge ── */}
      <div className="flex flex-col gap-4">

        {/* Net Profit KPI */}
        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-3">Net profit</p>
          <p className="text-4xl font-bold text-white">
            ${(kpi.netProfit / 1000).toFixed(2)}
            <span className="text-2xl text-gray-400">k</span>
          </p>
          <p className="text-xs text-gray-500 mt-1 mb-2">This month</p>
          <p className="text-xs text-green-400 flex items-center gap-1">
            <ArrowUp size={11} /> +2.02% vs last month
          </p>
        </div>

        {/* Net Profit Margin */}
        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-3">Net profit margin</p>
          <p className="text-4xl font-bold text-white">{kpi.netProfitMargin}%</p>
          <p className="text-xs text-green-400 flex items-center gap-1 mt-2">
            <ArrowUp size={11} /> 2% vs last month
          </p>
        </div>

        {/* Avg order value gauge */}
        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40 flex-1 flex flex-col">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-2">Avg. order value</p>
          <div className="flex-1 flex flex-col items-center justify-center">
            <GaugeChartWidget value={kpi.avgOrderValue} max={50} />
            <div className="flex justify-between w-full px-3 mt-1">
              <span className="text-xs text-gray-500 font-bold">$0</span>
              <span className="text-xs text-gray-500 font-bold">$50</span>
            </div>
            <p className="text-4xl font-bold text-white mt-3">${Math.round(kpi.avgOrderValue)}</p>
          </div>
        </div>
      </div>

      {/* ── CỘT 4: P&L Statement ── */}
      <div className="flex flex-col gap-4">

        <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40 flex-1">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-5">P&L statement — last month</p>

          {/* Revenue section */}
          <div className="space-y-2.5 pb-4 mb-4 border-b border-gray-700/60">
            {[
              { label: 'Sale price', value: '$22K', positive: true },
              { label: 'Referer cut', value: '$209', positive: false },
            ].map((row) => (
              <div key={row.label} className="flex justify-between text-sm text-gray-300">
                <span>{row.label}</span>
                <span className={`font-medium ${row.positive ? 'text-white' : 'text-red-400'}`}>{row.value}</span>
              </div>
            ))}
          </div>

          {/* Cost section */}
          <div className="space-y-2.5 pb-4 mb-4 border-b border-gray-700/60">
            {[
              { label: 'Packaging costs', value: '$380' },
              { label: 'Shipping costs', value: '$1,140' },
              { label: 'Warehouse costs', value: '$912' },
            ].map((row) => (
              <div key={row.label} className="flex justify-between text-sm text-gray-300">
                <span>{row.label}</span>
                <span className="text-red-400 font-medium">{row.value}</span>
              </div>
            ))}
          </div>

          {/* Fees */}
          <div className="space-y-2.5 pb-4 mb-4 border-b border-gray-700/60">
            <div className="flex justify-between text-sm text-gray-300">
              <span>Paypal transactions</span>
              <span className="text-red-400 font-medium">$441</span>
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between text-sm font-bold text-white mb-6">
            <span>Total costs</span>
            <span>$3,131</span>
          </div>

          {/* Sales by referer */}
          <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-3">Sales by referer</p>
          <div className="space-y-2">
            {[
              { label: 'No value', value: '$15.3K' },
              { label: 'rawes.com', value: '$1,124' },
              { label: 'robit.biz', value: '$958' },
              { label: 'gh.com', value: '$546' },
              { label: 'herman-rolls.com', value: '$213' },
            ].map((row) => (
              <div key={row.label} className="flex justify-between text-xs text-gray-400">
                <span className="text-blue-400 hover:underline cursor-pointer">{row.label}</span>
                <span className="text-gray-200 font-medium">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
