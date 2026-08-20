import { Bell, Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center bg-slate-100 rounded-md px-3 py-2 w-96 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
        <Search className="text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Tìm kiếm mã đơn hàng, sản phẩm..." 
          className="bg-transparent border-none outline-none ml-2 w-full text-sm placeholder:text-slate-400"
        />
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative text-slate-500 hover:text-slate-700">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
            3
          </span>
        </button>
        <div className="flex items-center gap-2 border-l border-slate-200 pl-4 ml-2">
          <div className="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-sm">
            AD
          </div>
          <div className="text-sm">
            <p className="font-semibold text-slate-700 leading-tight">Admin</p>
            <p className="text-xs text-slate-500 leading-tight">Toàn quyền</p>
          </div>
        </div>
      </div>
    </header>
  );
}
