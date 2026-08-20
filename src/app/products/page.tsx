"use client";
import { Search, Plus, Filter, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

const products = [
  { id: "AQ001", name: "Áo thun Basic", category: "Áo thun", material: "Cotton 65/35", colors: 4, sizes: 5 },
  { id: "AQ002", name: "Áo khoác dù", category: "Áo khoác", material: "Vải dù 2 lớp", colors: 2, sizes: 4 },
  { id: "QJ001", name: "Quần Jeans Kaki", category: "Quần dài", material: "Denim / Kaki", colors: 3, sizes: 6 },
  { id: "DP001", name: "Đồng phục học sinh", category: "Đồng phục", material: "Kate Silk", colors: 2, sizes: 5 },
];

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Thư viện Sản phẩm</h1>
          <p className="text-slate-500">Quản lý định mức, tài liệu kỹ thuật và hình ảnh sản phẩm.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
          <Plus size={18} />
          Thêm sản phẩm
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="flex items-center bg-white rounded-md border border-slate-300 px-3 py-1.5 w-80">
            <Search className="text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Tìm kiếm mã, tên sản phẩm..." 
              className="bg-transparent border-none outline-none ml-2 w-full text-sm"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 text-slate-600 bg-white border border-slate-300 px-3 py-1.5 rounded-md hover:bg-slate-50 transition text-sm font-medium">
              <Filter size={16} />
              Lọc sản phẩm
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow group cursor-pointer bg-white">
              <div className="h-48 bg-slate-100 flex items-center justify-center relative">
                <ImageIcon className="text-slate-300" size={48} />
                <div className="absolute inset-0 bg-indigo-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded">{product.id}</span>
                </div>
                <p className="text-sm text-slate-500 mb-3">{product.material}</p>
                
                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <div className="flex flex-col">
                    <span className="text-slate-400">Danh mục</span>
                    <span className="font-medium">{product.category}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate-400">Màu sắc</span>
                    <span className="font-medium">{product.colors} màu</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate-400">Size</span>
                    <span className="font-medium">{product.sizes} size</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
