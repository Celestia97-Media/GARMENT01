import Link from 'next/link';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Calendar, 
  Activity, 
  Layers, 
  Grid, 
  CheckCircle, 
  Box, 
  BarChart2,
  Users,
  Settings
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Đơn hàng', href: '/orders', icon: ShoppingCart },
  { name: 'Sản phẩm', href: '/products', icon: Package },
  { name: 'Kế hoạch SX', href: '/planning', icon: Calendar },
  { name: 'Tiến độ', href: '/production', icon: Activity },
  { name: 'Nguyên phụ liệu', href: '/materials', icon: Layers },
  { name: 'Size & Màu', href: '/matrix', icon: Grid },
  { name: 'QC & Chất lượng', href: '/qc', icon: CheckCircle },
  { name: 'Đóng gói & Giao', href: '/delivery', icon: Box },
  { name: 'Báo cáo', href: '/reports', icon: BarChart2 },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex-shrink-0 flex flex-col h-screen overflow-hidden">
      <div className="h-16 flex items-center px-6 font-bold text-xl text-white border-b border-slate-800 flex-shrink-0">
        Garment ERP
      </div>
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">Phân hệ chính</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.name} href={item.href} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
              <Icon size={18} />
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          );
        })}

        <div className="mt-8 mb-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">Quản trị</div>
          <Link href="/users" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
            <Users size={18} />
            <span className="text-sm font-medium">Người dùng & Quyền</span>
          </Link>
          <Link href="/settings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
            <Settings size={18} />
            <span className="text-sm font-medium">Cài đặt</span>
          </Link>
        </div>
      </nav>
      
      <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center flex-shrink-0">
        Garment ERP v1.0
      </div>
    </aside>
  );
}
