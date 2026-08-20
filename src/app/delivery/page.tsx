"use client";
import { useState } from "react";
import { Package, Truck, Search, Plus } from "lucide-react";

const deliveries = [
  { id: "VD001", order: "DH001", boxes: 20, qty: 1000, date: "28/08/2026", carrier: "GHTK", tracking: "GHTK123456", status: "Chờ giao" },
  { id: "VD002", order: "DH003", boxes: 10, qty: 500, date: "20/08/2026", carrier: "Viettel Post", tracking: "VT888999", status: "Đã giao" },
  { id: "VD003", order: "DH005", boxes: 30, qty: 1500, date: "22/08/2026", carrier: "Xe nội bộ", tracking: "-", status: "Đang giao" },
];

export default function DeliveryPage() {
  const [activeTab, setActiveTab] = useState("Giao hàng");

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Đóng gói & Giao hàng</h1>
          <p className="text-slate-500">Quản lý số thùng, vận đơn và trạng thái giao hàng.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
          <Plus size={18} />
          Tạo Vận đơn mới
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-200">
          {["Đóng gói", "Giao hàng"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tab 
                  ? "border-indigo-600 text-indigo-600 bg-indigo-50/50" 
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              }`}
            >
              {tab === "Đóng gói" ? <Package size={16} className="inline mr-2" /> : <Truck size={16} className="inline mr-2" />}
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === "Giao hàng" ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Mã VĐ</th>
                    <th className="px-4 py-3 font-semibold">Đơn hàng</th>
                    <th className="px-4 py-3 font-semibold">Số thùng</th>
                    <th className="px-4 py-3 font-semibold">Tổng SP</th>
                    <th className="px-4 py-3 font-semibold">Ngày giao</th>
                    <th className="px-4 py-3 font-semibold">Vận chuyển</th>
                    <th className="px-4 py-3 font-semibold">Mã Tracking</th>
                    <th className="px-4 py-3 font-semibold">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {deliveries.map((del) => {
                    let statusColor = "bg-slate-100 text-slate-700";
                    if (del.status === "Đã giao") statusColor = "bg-emerald-100 text-emerald-700";
                    if (del.status === "Đang giao") statusColor = "bg-blue-100 text-blue-700";
                    if (del.status === "Chờ giao") statusColor = "bg-amber-100 text-amber-700";
                    
                    return (
                      <tr key={del.id} className="hover:bg-slate-50 transition">
                        <td className="px-4 py-3 font-bold text-slate-800">{del.id}</td>
                        <td className="px-4 py-3 font-bold text-indigo-600">{del.order}</td>
                        <td className="px-4 py-3">{del.boxes} thùng</td>
                        <td className="px-4 py-3 font-semibold">{del.qty}</td>
                        <td className="px-4 py-3">{del.date}</td>
                        <td className="px-4 py-3 font-medium">{del.carrier}</td>
                        <td className="px-4 py-3 font-mono text-xs">{del.tracking}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${statusColor}`}>
                            {del.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-slate-400">
              <Package size={48} className="mb-4 opacity-20" />
              <p>Phân hệ <strong>Đóng gói</strong> (quét mã vạch từng thùng) đang được phát triển.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
