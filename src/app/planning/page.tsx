"use client";
import { Plus, ArrowRight, Calendar as CalendarIcon, User } from "lucide-react";

const productionOrders = [
  { 
    id: "LSX001", orderId: "DH001", product: "Áo thun cổ tròn", qty: 1000, 
    startDate: "21/08/2026", endDate: "27/08/2026", 
    status: "Đang chạy",
    allocations: [
      { line: "Chuyền 1", qty: 500, manager: "Lê Văn Tám" },
      { line: "Chuyền 2", qty: 500, manager: "Phạm Thị Chín" }
    ]
  },
  { 
    id: "LSX002", orderId: "DH002", product: "Quần Jeans Kaki", qty: 2500, 
    startDate: "23/08/2026", endDate: "29/08/2026", 
    status: "Chờ vật tư",
    allocations: [
      { line: "Chuyền 3", qty: 1500, manager: "Trần Văn Mười" },
      { line: "Chuyền 4", qty: 1000, manager: "Nguyễn Thị Mười Một" }
    ]
  }
];

export default function PlanningPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Kế hoạch Sản xuất</h1>
          <p className="text-slate-500">Chuyển đổi Đơn hàng thành Lệnh sản xuất và phân bổ chuyền may.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
          <Plus size={18} />
          Tạo Lệnh Sản Xuất
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {productionOrders.map(order => (
          <div key={order.id} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="font-bold text-slate-800 text-lg">{order.id}</span>
                <span className="text-slate-400"><ArrowRight size={16}/></span>
                <span className="font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded border border-indigo-100">{order.orderId}</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                order.status === 'Đang chạy' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}>
                {order.status}
              </span>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Sản phẩm</p>
                  <p className="font-medium text-slate-800">{order.product}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500 mb-1">Sản lượng tổng</p>
                  <p className="font-bold text-slate-800 text-lg">{order.qty.toLocaleString()} SP</p>
                </div>
              </div>

              <div className="flex items-center gap-6 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <CalendarIcon size={16} className="text-slate-400" />
                  <span>Bắt đầu: <strong className="text-slate-800">{order.startDate}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <CalendarIcon size={16} className="text-slate-400" />
                  <span>Kết thúc: <strong className="text-slate-800">{order.endDate}</strong></span>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-700 mb-3">Phân bổ chuyền may:</p>
                <div className="space-y-2">
                  {order.allocations.map((alloc, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                          {alloc.line.replace('Chuyền ', 'C')}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{alloc.line}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <User size={12} /> Phụ trách: {alloc.manager}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500 mb-0.5">Chỉ tiêu</p>
                        <p className="font-bold text-indigo-600">{alloc.qty.toLocaleString()} SP</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
