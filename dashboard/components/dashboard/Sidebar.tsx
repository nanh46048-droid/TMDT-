'use client';
import { LayoutDashboard, ShoppingCart, Users, BarChart3, Settings, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { icon: LayoutDashboard, label: 'KPI Dashboard', href: '/dashboard/admin' },
  { icon: ShoppingCart, label: 'Đơn hàng', href: '/dashboard/orders' },
  { icon: Users, label: 'Khách hàng', href: '/dashboard/customers' },
  { icon: TrendingUp, label: 'Doanh thu', href: '/dashboard/revenue' },
  { icon: BarChart3, label: 'Báo cáo', href: '/dashboard/reports' },
  { icon: Settings, label: 'Cài đặt', href: '/dashboard/settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  
  return (
    <aside className="w-60 bg-[#1e1e2d] border-r border-gray-800/60 hidden md:flex flex-col flex-shrink-0">
      <div className="p-6 border-b border-gray-800/60">
        <div className="text-lg font-bold text-green-400 tracking-tight">TMĐT Admin</div>
        <div className="text-xs text-gray-500 mt-0.5">Analytics Portal</div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item, i) => {
          const isActive = pathname === item.href || (pathname === '/' && item.href === '/dashboard/admin');
          return (
            <Link
              key={i}
              href={item.href}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                isActive
                  ? 'bg-green-500/10 text-green-400 font-medium'
                  : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-800/60">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-sm font-bold">A</div>
          <div>
            <div className="text-xs font-medium text-gray-200">Admin</div>
            <div className="text-xs text-gray-500">admin@tmdt.vn</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
