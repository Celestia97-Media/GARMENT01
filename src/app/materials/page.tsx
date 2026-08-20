"use client";
import { Search, AlertCircle, Plus, Filter, Package } from "lucide-react";

const materials = [
  { id: "NPL01", name: "Vải Cotton 65/35 Đen", usedFor: "AQ001", unit: "kg", required: 650, inStock: 500, missing: 150 },
  { id: "NPL02", name: "Chỉ may đen", usedFor: "AQ001", unit: "cuộn", required: 20, inStock: 50, missing: 0 },
  { id: "NPL03", name: "Nhãn mác", usedFor: "AQ001", unit: "cái", required: 1000, inStock: 800, missing: 200 },
  { id: "NPL04", name: "Túi nilon", usedFor: "AQ001", unit: "cái", required: 1000, inStock: 1500, missing: 0 },
  { id: "NPL05", name: "Vải Kaki Xanh", usedFor: "QJ001", unit: "mét", required: 1500, inStock: 1500, missing: 0 },
];

export default function MaterialsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quản lý Nguyên phụ liệu</h1>
          <p className="text-slate-500">Quản lý kho vật tư dựa trên định mức BOM của Đơn hàng.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
          <Plus size={18} />
          Nhập kho NPL
        </button>
      </div>

      {/* Cảnh báo thiếu hụt */}
      <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-rose-800 flex items-center gap-2 mb-4">
          <AlertCircle size={20} /> Cảnh báo thiếu vật tư sản xuất
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {materials.filter(m => m.missing > 0).map((mat, idx) => (
            <div key={idx} className="bg-white p-3 rounded-lg border border-rose-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                  <Package size={20} />
                </div>
                <div>
                  <p className="font-bold text-slate-800">{mat.name}</p>
                  <p className="text-xs text-slate-500">Cần cho Đơn/SP: <span className="font-semibold text-indigo-600">{mat.usedFor}</span></p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-rose-600">Thiếu hụt</p>
                <p className="font-bold text-rose-700 text-lg">{mat.missing} {mat.unit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="flex items-center bg-white rounded-md border border-slate-300 px-3 py-1.5 w-80">
            <Search className="text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Tìm kiếm vật tư..." 
              className="bg-transparent border-none outline-none ml-2 w-full text-sm"
            />
          </div>
          <button className="flex items-center gap-2 text-slate-600 bg-white border border-slate-300 px-3 py-1.5 rounded-md hover:bg-slate-50 transition text-sm font-medium">
            <Filter size={16} /> Lọc
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Mã NPL</th>
                <th className="px-4 py-3 font-semibold">Tên vật tư</th>
                <th className="px-4 py-3 font-semibold">Sử dụng cho</th>
                <th className="px-4 py-3 font-semibold text-right">Cần (BOM)</th>
                <th className="px-4 py-3 font-semibold text-right">Đã nhập kho</th>
                <th className="px-4 py-3 font-semibold text-right">Tình trạng (Thiếu)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {materials.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3 font-medium text-slate-800">{m.id}</td>
                  <td className="px-4 py-3 font-bold text-slate-700">{m.name}</td>
                  <td className="px-4 py-3">
                    <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-semibold">{m.usedFor}</span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">{m.required} {m.unit}</td>
                  <td className="px-4 py-3 text-right font-medium text-indigo-600">{m.inStock} {m.unit}</td>
                  <td className="px-4 py-3 text-right font-bold">
                    {m.missing > 0 ? (
                      <span className="text-rose-600 bg-rose-50 px-2 py-1 rounded">Thiếu {m.missing} {m.unit}</span>
                    ) : (
                      <span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Đủ NPL</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
