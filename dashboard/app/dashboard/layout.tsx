import Sidebar from '@/components/dashboard/Sidebar';
import ClockDisplay from '@/components/dashboard/ClockDisplay';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#151521] text-white overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="flex justify-between items-center px-8 py-5 border-b border-gray-800/50 sticky top-0 bg-[#151521] z-10">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Ecommerce KPI dashboard</h1>
            <p className="text-xs text-gray-500 mt-0.5">Powered by TMĐT Store</p>
          </div>
          <ClockDisplay />
        </header>
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
