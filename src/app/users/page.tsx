"use client";
import { Search, Plus, UserCircle, Shield, Edit, Trash2 } from "lucide-react";

const users = [
  { id: "U001", name: "Nguyễn Văn A", email: "admin@xemay.com", role: "Admin", dept: "Ban Giám Đốc", status: "Hoạt động" },
  { id: "U002", name: "Trần Thị B", email: "kehoach@xemay.com", role: "Quản lý Kế hoạch", dept: "Phòng Kế hoạch", status: "Hoạt động" },
  { id: "U003", name: "Lê Văn C", email: "kho@xemay.com", role: "Thủ Kho", dept: "Kho NPL", status: "Hoạt động" },
  { id: "U004", name: "Phạm D", email: "qc@xemay.com", role: "Nhân viên QC", dept: "Phòng Chất Lượng", status: "Tạm khóa" },
];

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quản lý Người dùng & Phân quyền</h1>
          <p className="text-slate-500">Phân quyền (RBAC) cho nhân viên và các phòng ban.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
          <Plus size={18} />
          Thêm người dùng
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="flex items-center bg-white rounded-md border border-slate-300 px-3 py-1.5 w-80">
            <Search className="text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Tìm tên, email nhân viên..." 
              className="bg-transparent border-none outline-none ml-2 w-full text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Nhân viên</th>
                <th className="px-4 py-3 font-semibold">Phòng ban</th>
                <th className="px-4 py-3 font-semibold">Vai trò (Role)</th>
                <th className="px-4 py-3 font-semibold">Trạng thái</th>
                <th className="px-4 py-3 font-semibold text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                        <UserCircle size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium">{user.dept}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded w-max">
                      <Shield size={14} className={user.role === 'Admin' ? 'text-rose-500' : 'text-slate-500'} />
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${user.status === 'Hoạt động' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="text-slate-400 hover:text-indigo-600 transition"><Edit size={16} /></button>
                      <button className="text-slate-400 hover:text-rose-600 transition"><Trash2 size={16} /></button>
                    </div>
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
