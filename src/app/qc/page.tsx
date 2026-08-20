"use client";
import { Search, Plus, Filter, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

const qcTickets = [
  { id: "QC001", order: "DH001", date: "20/08/2026", inspector: "Trần Văn B", total: 500, passed: 480, failed: 20 },
  { id: "QC002", order: "DH001", date: "21/08/2026", inspector: "Trần Văn B", total: 150, passed: 145, failed: 5 },
  { id: "QC003", order: "DH002", date: "22/08/2026", inspector: "Nguyễn Thị QC", total: 1000, passed: 900, failed: 100 },
];

const errorCategories = [
  { name: "Lỗi đường may", count: 60, percent: 48 },
  { name: "Lỗi vải", count: 25, percent: 20 },
  { name: "Lỗi màu sắc", count: 15, percent: 12 },
  { name: "Lỗi kích thước", count: 10, percent: 8 },
  { name: "Lỗi in/thêu", count: 15, percent: 12 },
];

export default function QCPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quản lý Chất lượng (QC)</h1>
          <p className="text-slate-500">Phiếu kiểm hàng, tỷ lệ lỗi và thống kê các loại lỗi.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
          <Plus size={18} />
          Tạo Phiếu QC
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Error Breakdown */}
        <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <AlertTriangle size={18} className="text-amber-500" />
            Phân loại lỗi thường gặp
          </h3>
          <div className="space-y-4">
            {errorCategories.map((err, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-slate-700">{err.name}</span>
                  <span className="font-bold text-slate-900">{err.count} ({err.percent}%)</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${err.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QC Tickets */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
            <h3 className="font-bold text-slate-800">Lịch sử Phiếu kiểm hàng (QC)</h3>
            <div className="flex items-center bg-white rounded-md border border-slate-300 px-3 py-1.5 w-64">
              <Search className="text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Tìm mã phiếu QC..." 
                className="bg-transparent border-none outline-none ml-2 w-full text-sm"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Mã QC</th>
                  <th className="px-4 py-3 font-semibold">Đơn hàng</th>
                  <th className="px-4 py-3 font-semibold">Người kiểm</th>
                  <th className="px-4 py-3 font-semibold text-center">Đã kiểm</th>
                  <th className="px-4 py-3 font-semibold text-center">Đạt</th>
                  <th className="px-4 py-3 font-semibold text-center">Lỗi</th>
                  <th className="px-4 py-3 font-semibold text-center">Tỷ lệ lỗi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {qcTickets.map((qc) => {
                  const errorRate = ((qc.failed / qc.total) * 100).toFixed(1);
                  return (
                    <tr key={qc.id} className="hover:bg-slate-50 transition">
                      <td className="px-4 py-3 font-bold text-indigo-600">{qc.id}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">{qc.order}</td>
                      <td className="px-4 py-3">{qc.inspector}</td>
                      <td className="px-4 py-3 text-center font-semibold">{qc.total}</td>
                      <td className="px-4 py-3 text-center font-bold text-emerald-600 bg-emerald-50/50">{qc.passed}</td>
                      <td className="px-4 py-3 text-center font-bold text-rose-600 bg-rose-50/50">{qc.failed}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${Number(errorRate) > 5 ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'}`}>
                          {errorRate}%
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
    </div>
  );
}
