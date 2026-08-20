"use client";
import { useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, Printer, Edit, Download, CheckCircle2 } from "lucide-react";

const tabs = ["Tổng quan", "Sản phẩm", "Size/Màu", "Sản xuất", "NPL", "QC", "Giao hàng", "Lịch sử"];

export default function OrderDetails({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const orderId = unwrappedParams.id;
  const [activeTab, setActiveTab] = useState("Tổng quan");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/orders" className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition">
            <ArrowLeft size={20} className="text-slate-600" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-800">{orderId} - Áo thun cổ tròn</h1>
              <span className="bg-emerald-100 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-semibold border border-emerald-200">
                Đang sản xuất (65%)
              </span>
            </div>
            <p className="text-slate-500 text-sm mt-1">Khách hàng: <span className="font-semibold text-slate-700">Công ty ABC</span> | Ngày nhận: 20/08/2026 | Deadline: 28/08/2026</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg flex items-center gap-2 hover:bg-slate-50 text-sm font-medium">
            <Printer size={16} /> In phiếu
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center gap-2 hover:bg-indigo-700 text-sm font-medium">
            <Edit size={16} /> Cập nhật
          </button>
        </div>
      </div>

      {/* Tabs Nav */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-200 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab 
                  ? "border-indigo-600 text-indigo-600 bg-indigo-50/50" 
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "Tổng quan" && (
            <div className="space-y-6">
              <div className="grid grid-cols-4 gap-6">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">Số lượng tổng</p>
                  <p className="text-xl font-bold text-slate-800">1,000 áo</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">Đã cắt</p>
                  <p className="text-xl font-bold text-slate-800">1,000 (100%)</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">Đã may</p>
                  <p className="text-xl font-bold text-slate-800">650 (65%)</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">Đã QC đạt</p>
                  <p className="text-xl font-bold text-slate-800">500 (50%)</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-slate-800 mb-4">Tiến độ chi tiết</h3>
                <div className="w-full bg-slate-100 h-8 rounded-full flex overflow-hidden border border-slate-200">
                  <div className="bg-emerald-500 h-full flex items-center justify-center text-xs font-bold text-white transition-all" style={{width: '50%'}}>QC (50%)</div>
                  <div className="bg-indigo-500 h-full flex items-center justify-center text-xs font-bold text-white transition-all" style={{width: '15%'}}>May (15%)</div>
                  <div className="bg-amber-400 h-full flex items-center justify-center text-xs font-bold text-white transition-all" style={{width: '35%'}}>Cắt (35%)</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Size/Màu" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800">Ma trận Size & Màu sắc</h3>
                <button className="text-sm text-indigo-600 font-medium flex items-center gap-2 hover:underline">
                  <Download size={16} /> Xuất Excel
                </button>
              </div>
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-center text-sm">
                  <thead className="bg-slate-100 text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 font-semibold text-left">Màu sắc</th>
                      <th className="px-4 py-3 font-semibold">S</th>
                      <th className="px-4 py-3 font-semibold">M</th>
                      <th className="px-4 py-3 font-semibold">L</th>
                      <th className="px-4 py-3 font-semibold">XL</th>
                      <th className="px-4 py-3 font-semibold">XXL</th>
                      <th className="px-4 py-3 font-bold bg-slate-200">Tổng</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-left flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-slate-900 border border-slate-300"></div> Đen
                      </td>
                      <td className="px-4 py-3">50</td>
                      <td className="px-4 py-3">100</td>
                      <td className="px-4 py-3">150</td>
                      <td className="px-4 py-3">100</td>
                      <td className="px-4 py-3">50</td>
                      <td className="px-4 py-3 font-bold bg-slate-50">450</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-left flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-white border border-slate-300"></div> Trắng
                      </td>
                      <td className="px-4 py-3">50</td>
                      <td className="px-4 py-3">100</td>
                      <td className="px-4 py-3">150</td>
                      <td className="px-4 py-3">150</td>
                      <td className="px-4 py-3">100</td>
                      <td className="px-4 py-3 font-bold bg-slate-50">550</td>
                    </tr>
                    <tr className="bg-slate-100 font-bold border-t-2 border-slate-200 text-slate-800">
                      <td className="px-4 py-3 text-left">Tổng cộng</td>
                      <td className="px-4 py-3 text-indigo-600">100</td>
                      <td className="px-4 py-3 text-indigo-600">200</td>
                      <td className="px-4 py-3 text-indigo-600">300</td>
                      <td className="px-4 py-3 text-indigo-600">250</td>
                      <td className="px-4 py-3 text-indigo-600">150</td>
                      <td className="px-4 py-3 text-rose-600 bg-slate-200">1,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "Lịch sử" && (
            <div className="space-y-6">
              <h3 className="font-bold text-slate-800">Lịch sử thao tác</h3>
              <div className="relative border-l-2 border-slate-200 ml-4 space-y-6">
                <div className="relative pl-6">
                  <div className="absolute w-4 h-4 bg-emerald-500 rounded-full -left-[9px] top-1 border-4 border-white"></div>
                  <p className="text-sm font-bold text-slate-800">10:15 - 20/08/2026</p>
                  <p className="text-sm text-slate-600 mt-1">Nguyễn Văn C cập nhật trạng thái: <span className="font-medium bg-slate-100 px-1 rounded">Đang cắt</span> → <span className="font-medium bg-indigo-50 text-indigo-700 px-1 rounded">Đang may</span></p>
                </div>
                <div className="relative pl-6">
                  <div className="absolute w-4 h-4 bg-slate-400 rounded-full -left-[9px] top-1 border-4 border-white"></div>
                  <p className="text-sm font-bold text-slate-800">09:10 - 20/08/2026</p>
                  <p className="text-sm text-slate-600 mt-1">Trần Văn B cập nhật QC: <span className="font-medium text-rose-600">10 sản phẩm lỗi</span> (Lỗi đường may)</p>
                </div>
                <div className="relative pl-6">
                  <div className="absolute w-4 h-4 bg-slate-400 rounded-full -left-[9px] top-1 border-4 border-white"></div>
                  <p className="text-sm font-bold text-slate-800">08:32 - 20/08/2026</p>
                  <p className="text-sm text-slate-600 mt-1">Nguyễn Văn A cập nhật tiến độ từ <span className="font-medium">55%</span> → <span className="font-medium">65%</span></p>
                </div>
              </div>
            </div>
          )}

          {/* Placeholder cho các tab khác */}
          {!["Tổng quan", "Size/Màu", "Lịch sử"].includes(activeTab) && (
            <div className="py-12 flex flex-col items-center justify-center text-slate-400">
              <CheckCircle2 size={48} className="mb-4 opacity-20" />
              <p>Nội dung phân hệ <strong className="text-slate-600">{activeTab}</strong> đang được phát triển.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
