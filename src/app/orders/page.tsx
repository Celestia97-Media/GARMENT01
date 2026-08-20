"use client";
import Link from "next/link";
import { Search, Plus, Filter, ChevronRight } from "lucide-react";

const orders = [
  { id: "DH001", client: "Công ty ABC", product: "Áo thun cổ tròn", date: "20/08/2026", deadline: "28/08/2026", qty: 1000, progress: 65, status: "Đang may", priority: "Cao" },
  { id: "DH002", client: "Fashion VN", product: "Quần Jeans Kaki", date: "15/08/2026", deadline: "30/08/2026", qty: 2500, progress: 25, status: "Đang cắt", priority: "Bình thường" },
  { id: "DH003", client: "Global Style", product: "Áo khoác gió", date: "10/08/2026", deadline: "20/08/2026", qty: 500, progress: 100, status: "Hoàn thành", priority: "Bình thường" },
  { id: "DH004", client: "Local Brand X", product: "Hoodie form rộng", date: "18/08/2026", deadline: "25/08/2026", qty: 300, progress: 0, status: "Chờ nguyên liệu", priority: "Thấp" },
  { id: "DH005", client: "Công ty DEF", product: "Đồng phục sự kiện", date: "19/08/2026", deadline: "22/08/2026", qty: 1500, progress: 45, status: "Đang in/thêu", priority: "Khẩn cấp" },
];

const renderProgressBar = (percent: number) => {
  const filledBlocks = Math.floor(percent / 10);
  const emptyBlocks = 10 - filledBlocks;
  const blocks = "█".repeat(filledBlocks) + "░".repeat(emptyBlocks);
  
  let color = "text-indigo-600";
  if (percent === 100) color = "text-emerald-500";
  else if (percent < 30) color = "text-amber-500";

  return (
    <div className="flex items-center gap-2">
      <span className={`text-xs font-mono tracking-tighter ${color}`}>{blocks}</span>
      <span className="text-xs font-semibold w-8 text-right">{percent}%</span>
    </div>
  );
};

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quản lý Đơn hàng</h1>
          <p className="text-slate-500">Danh sách các đơn hàng đang được xử lý tại xưởng.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
          <Plus size={18} />
          Tạo đơn hàng mới
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="flex items-center bg-white rounded-md border border-slate-300 px-3 py-1.5 w-80">
            <Search className="text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Tìm theo mã đơn, khách hàng..." 
              className="bg-transparent border-none outline-none ml-2 w-full text-sm"
            />
          </div>
          <button className="flex items-center gap-2 text-slate-600 bg-white border border-slate-300 px-3 py-1.5 rounded-md hover:bg-slate-50 transition text-sm font-medium">
            <Filter size={16} />
            Lọc đơn hàng
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Mã ĐH</th>
                <th className="px-4 py-3 font-semibold">Khách hàng</th>
                <th className="px-4 py-3 font-semibold">Sản phẩm</th>
                <th className="px-4 py-3 font-semibold text-center">Số lượng</th>
                <th className="px-4 py-3 font-semibold">Deadline</th>
                <th className="px-4 py-3 font-semibold">Trạng thái</th>
                <th className="px-4 py-3 font-semibold">Tiến độ</th>
                <th className="px-4 py-3 font-semibold text-center">Chi tiết</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3 font-bold text-slate-800">
                    <Link href={`/orders/${order.id}`} className="hover:text-indigo-600">
                      {order.id}
                    </Link>
                  </td>
                  <td className="px-4 py-3 font-medium">{order.client}</td>
                  <td className="px-4 py-3">{order.product}</td>
                  <td className="px-4 py-3 text-center font-semibold">{order.qty.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={order.priority === "Khẩn cấp" ? "text-rose-600 font-semibold" : ""}>
                      {order.deadline}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {renderProgressBar(order.progress)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Link href={`/orders/${order.id}`} className="inline-flex items-center justify-center w-8 h-8 rounded-full text-indigo-600 hover:bg-indigo-50 transition">
                      <ChevronRight size={18} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="p-4 border-t border-slate-200 flex justify-between items-center text-sm text-slate-500 bg-slate-50">
          <span>Hiển thị 1-5 của 24 đơn hàng</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-100">Trước</button>
            <button className="px-3 py-1 border border-slate-300 rounded bg-indigo-50 text-indigo-600 font-medium">1</button>
            <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-100">2</button>
            <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-100">3</button>
            <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-100">Sau</button>
          </div>
        </div>
      </div>
    </div>
  );
}
