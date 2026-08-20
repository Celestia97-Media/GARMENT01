"use client";
import { 
  ShoppingCart, CheckCircle, Clock, AlertTriangle, AlertCircle, Play
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from 'recharts';

const kpiData = [
  { label: 'Tổng đơn hàng', value: 124, icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Đơn mới', value: 12, icon: AlertCircle, color: 'text-indigo-600', bg: 'bg-indigo-100' },
  { label: 'Đang sản xuất', value: 45, icon: Play, color: 'text-amber-600', bg: 'bg-amber-100' },
  { label: 'Hoàn thành', value: 65, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { label: 'Đơn trễ hạn', value: 2, icon: Clock, color: 'text-rose-600', bg: 'bg-rose-100' },
];

const productionData = [
  { name: 'T2', 'Mục tiêu': 1000, 'Thực tế': 950 },
  { name: 'T3', 'Mục tiêu': 1000, 'Thực tế': 1050 },
  { name: 'T4', 'Mục tiêu': 1200, 'Thực tế': 1100 },
  { name: 'T5', 'Mục tiêu': 1200, 'Thực tế': 1150 },
  { name: 'T6', 'Mục tiêu': 1500, 'Thực tế': 1400 },
  { name: 'T7', 'Mục tiêu': 1000, 'Thực tế': 980 },
  { name: 'CN', 'Mục tiêu': 0, 'Thực tế': 0 },
];

const orderStatusData = [
  { name: 'Thiết kế', value: 5 },
  { name: 'Duyệt mẫu', value: 8 },
  { name: 'Cắt', value: 12 },
  { name: 'May', value: 20 },
  { name: 'QC', value: 10 },
  { name: 'Đóng gói', value: 5 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Tổng quan (Dashboard)</h1>
        <p className="text-slate-500">Giám sát hoạt động xưởng may theo thời gian thực.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpiData.map((item, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${item.bg}`}>
              <item.icon className={item.color} size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">{item.label}</p>
              <h3 className="text-2xl font-bold text-slate-800">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Alerts & Warnings */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="text-rose-500" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Cảnh báo khẩn</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-rose-50 border border-rose-100 rounded-lg">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-rose-500 flex-shrink-0"></div>
                <div>
                  <p className="text-sm font-semibold text-rose-900">DH001 đã trễ 2 ngày</p>
                  <p className="text-xs text-rose-700">Khách hàng: Công ty ABC</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-100 rounded-lg">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-amber-500 flex-shrink-0"></div>
                <div>
                  <p className="text-sm font-semibold text-amber-900">DH005 còn 2 ngày đến deadline</p>
                  <p className="text-xs text-amber-700">Tiến độ hiện tại: 45% (Chậm hơn dự kiến)</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-rose-50 border border-rose-100 rounded-lg">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-rose-500 flex-shrink-0"></div>
                <div>
                  <p className="text-sm font-semibold text-rose-900">DH008 thiếu 500m vải</p>
                  <p className="text-xs text-rose-700">Vật tư: Cotton 65/35 Đen. Đã gửi yêu cầu nhập kho.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-100 rounded-lg">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-amber-500 flex-shrink-0"></div>
                <div>
                  <p className="text-sm font-semibold text-amber-900">Chuyền 3 đang thấp hơn kế hoạch</p>
                  <p className="text-xs text-amber-700">Hiệu suất: 82% (Kế hoạch: 95%)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Sản lượng theo ngày (Tuần này)</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={productionData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                  />
                  <Legend />
                  <Line type="monotone" dataKey="Mục tiêu" stroke="#94a3b8" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="Thực tế" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Đơn hàng theo công đoạn</h3>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={orderStatusData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} style={{ fontSize: '12px' }} />
                    <Tooltip cursor={{fill: '#f1f5f9'}} />
                    <Bar dataKey="value" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-800">Hiệu suất chuyền</h3>
                <span className="text-xs text-slate-500 font-medium">Hôm nay</span>
              </div>
              <div className="space-y-4 mt-2">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-slate-700">Chuyền 1</span>
                    <span className="text-emerald-600 font-bold">105%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-slate-700">Chuyền 2</span>
                    <span className="text-blue-600 font-bold">95%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-slate-700">Chuyền 3</span>
                    <span className="text-amber-600 font-bold">82%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
