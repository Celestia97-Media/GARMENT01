"use client";
import { useState } from "react";
import { Play, CheckCircle, Clock, AlertTriangle, Users, Target } from "lucide-react";

const stages = [
  { name: "Thiết kế", status: "Hoàn thành", progress: 100, pic: "Nguyễn Văn A", start: "20/08", end: "21/08", target: 1000, actual: 1000, error: 0 },
  { name: "Duyệt mẫu", status: "Hoàn thành", progress: 100, pic: "Trần Thị B", start: "21/08", end: "22/08", target: 1, actual: 1, error: 0 },
  { name: "Chuẩn bị NPL", status: "Hoàn thành", progress: 100, pic: "Lê Kho", start: "22/08", end: "23/08", target: 1000, actual: 1000, error: 0 },
  { name: "Cắt", status: "Hoàn thành", progress: 100, pic: "Phạm Cắt", start: "23/08", end: "24/08", target: 1000, actual: 1000, error: 5 },
  { name: "In/Thêu", status: "Hoàn thành", progress: 100, pic: "Hoàng In", start: "24/08", end: "25/08", target: 1000, actual: 1000, error: 2 },
  { name: "May", status: "Đang chạy", progress: 65, pic: "Quản đốc C", start: "25/08", end: "27/08", target: 1000, actual: 650, error: 10 },
  { name: "QC", status: "Đang chạy", progress: 50, pic: "QC E", start: "27/08", end: "28/08", target: 1000, actual: 500, error: 20 },
  { name: "Hoàn thiện", status: "Chưa bắt đầu", progress: 0, pic: "Vũ Thị D", start: "27/08", end: "28/08", target: 1000, actual: 0, error: 0 },
  { name: "Đóng gói", status: "Chưa bắt đầu", progress: 0, pic: "Tổ Đóng", start: "28/08", end: "28/08", target: 1000, actual: 0, error: 0 },
];

const lines = [
  { name: "Chuyền 1", workers: 25, order: "DH001", dailyTarget: 300, actual: 270, eff: 90 },
  { name: "Chuyền 2", workers: 22, order: "DH001", dailyTarget: 250, actual: 260, eff: 104 },
  { name: "Chuyền 3", workers: 28, order: "DH002", dailyTarget: 350, actual: 280, eff: 80 },
];

export default function ProductionPage() {
  const [activeTab, setActiveTab] = useState("Tiến độ Công đoạn");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Theo dõi Sản xuất</h1>
        <p className="text-slate-500">Giám sát tiến độ từng công đoạn và hiệu suất các chuyền may.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          {["Tiến độ Công đoạn", "Quản lý Chuyền"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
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
          {activeTab === "Tiến độ Công đoạn" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-800">Mã Lệnh SX:</span>
                  <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-md font-bold border border-indigo-200">LSX001</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-500">Trạng thái tổng thể:</span>
                  <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">Đang sản xuất (65%)</span>
                </div>
              </div>

              {/* Steps Kanban/List */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {stages.map((stage, idx) => {
                  let statusColor = "bg-slate-100 border-slate-200 text-slate-500";
                  let Icon = Clock;
                  
                  if (stage.status === "Hoàn thành") {
                    statusColor = "bg-emerald-50 border-emerald-200 text-emerald-700";
                    Icon = CheckCircle;
                  } else if (stage.status === "Đang chạy") {
                    statusColor = "bg-indigo-50 border-indigo-200 text-indigo-700";
                    Icon = Play;
                  }

                  return (
                    <div key={idx} className={`border rounded-xl p-4 transition-shadow hover:shadow-md ${statusColor.split(' ')[0]} ${statusColor.split(' ')[1]}`}>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-white shadow-sm border ${statusColor.split(' ')[1]}`}>
                            <Icon size={16} className={statusColor.split(' ')[2]} />
                          </div>
                          <h3 className="font-bold text-slate-800">{idx + 1}. {stage.name}</h3>
                        </div>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full bg-white border ${statusColor.split(' ')[1]} ${statusColor.split(' ')[2]}`}>
                          {stage.progress}%
                        </span>
                      </div>
                      
                      <div className="space-y-3 bg-white/60 p-3 rounded-lg border border-white/40">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Phụ trách:</span>
                          <span className="font-medium text-slate-800">{stage.pic}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Thời gian:</span>
                          <span className="font-medium text-slate-800">{stage.start} - {stage.end}</span>
                        </div>
                        
                        <div className="pt-2 border-t border-slate-200/50">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-500">SL Thực tế / Kế hoạch:</span>
                            <span className="font-bold text-slate-800">{stage.actual} / {stage.target}</span>
                          </div>
                          {stage.error > 0 && (
                            <div className="flex justify-between text-sm text-rose-600 mt-1">
                              <span>Số lượng lỗi:</span>
                              <span className="font-bold flex items-center gap-1"><AlertTriangle size={14}/> {stage.error}</span>
                            </div>
                          )}
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                          <div 
                            className={`h-1.5 rounded-full ${stage.progress === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`} 
                            style={{ width: `${stage.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "Quản lý Chuyền" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {lines.map((line, idx) => (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm hover:border-indigo-300 transition-colors">
                  <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-800">{line.name}</h3>
                    <div className="flex items-center gap-1 text-xs font-semibold bg-white border border-slate-200 px-2 py-1 rounded text-slate-600">
                      <Users size={14} /> {line.workers} CN
                    </div>
                  </div>
                  <div className="p-5 space-y-4">
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Đơn hàng đang chạy</p>
                      <p className="font-bold text-indigo-700 bg-indigo-50 inline-block px-3 py-1 rounded border border-indigo-100">{line.order}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Target size={14}/> Kế hoạch (ngày)</p>
                        <p className="font-bold text-slate-800 text-lg">{line.dailyTarget}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1"><CheckCircle size={14}/> Thực tế</p>
                        <p className={`font-bold text-lg ${line.actual < line.dailyTarget ? 'text-amber-600' : 'text-emerald-600'}`}>
                          {line.actual}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4 mt-2">
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-semibold text-slate-700">Hiệu suất chuyền</span>
                        <span className={`font-bold text-xl ${line.eff >= 100 ? 'text-emerald-600' : (line.eff > 85 ? 'text-indigo-600' : 'text-rose-600')}`}>
                          {line.eff}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                        <div 
                          className={`h-2.5 rounded-full ${line.eff >= 100 ? 'bg-emerald-500' : (line.eff > 85 ? 'bg-indigo-500' : 'bg-rose-500')}`} 
                          style={{ width: `${Math.min(line.eff, 100)}%` }}
                        ></div>
                      </div>
                      {line.eff < 90 && (
                        <p className="text-xs text-rose-600 mt-2 flex items-center gap-1">
                          <AlertTriangle size={12}/> Chuyền đang chậm hơn tiến độ dự kiến!
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
