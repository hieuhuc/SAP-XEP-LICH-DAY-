import React, { useState, useMemo } from 'react';
import { Calendar, Users, DoorOpen, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { LECTURERS, CLASSES, ROOMS, SLOTS } from '../data/mockData';
import { solveScheduling } from '../lib/scheduler';
import { ScheduleEntry, Day, Period } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function AdminDashboard() {
  const [schedule, setSchedule] = useState<ScheduleEntry[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = () => {
    setIsGenerating(true);
    setError('');
    
    // Use a timeout to allow UI to show loading state
    setTimeout(() => {
      const result = solveScheduling(LECTURERS, CLASSES, ROOMS, SLOTS);
      if (result) {
        setSchedule(result);
      } else {
        setError('Không thể tìm thấy lịch phù hợp với các ràng buộc hiện tại.');
      }
      setIsGenerating(false);
    }, 500);
  };

  const days: Day[] = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
  const periods: Period[] = ['Sáng', 'Chiều'];

  const getEntry = (day: Day, period: Period, room: string) => {
    const slotId = `${day}-${period}`;
    return schedule.find((s) => s.slotId === slotId && s.roomId === room);
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Bảng Điều Khiển Giáo Vụ</h1>
          <p className="text-slate-500">Quản lý và tự động sắp xếp lịch giảng dạy</p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-100"
        >
          <RefreshCw className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
          {isGenerating ? 'Đang xử lý...' : 'Tự động sắp xếp lịch'}
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
            <Users className="text-indigo-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Giảng viên</p>
            <p className="text-2xl font-bold text-slate-900">{LECTURERS.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
            <Calendar className="text-emerald-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Lớp học</p>
            <p className="text-2xl font-bold text-slate-900">{CLASSES.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
            <DoorOpen className="text-amber-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Phòng học</p>
            <p className="text-2xl font-bold text-slate-900">{ROOMS.length}</p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-700"
          >
            <AlertCircle className="w-5 h-5" />
            <p className="font-medium">{error}</p>
          </motion.div>
        )}

        {schedule.length > 0 && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3 text-emerald-700"
          >
            <CheckCircle2 className="w-5 h-5" />
            <p className="font-medium">Đã xếp lịch thành công cho {schedule.length}/{CLASSES.length} lớp học!</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-4 text-left text-sm font-semibold text-slate-600 sticky left-0 bg-slate-50 z-10">Thời gian / Phòng</th>
                {ROOMS.map((room) => (
                  <th key={room.id} className="p-4 text-center text-sm font-semibold text-slate-600 min-w-[200px]">
                    {room.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map((day) => (
                <React.Fragment key={day}>
                  {periods.map((period) => (
                    <tr key={`${day}-${period}`} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 sticky left-0 bg-white z-10 border-r border-slate-100">
                        <div className="font-bold text-slate-900">{day}</div>
                        <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                          {period} ({period === 'Sáng' ? '07:00-11:15' : '13:00-16:30'})
                        </div>
                      </td>
                      {ROOMS.map((room) => {
                        const entry = getEntry(day, period, room.id);
                        const lecturer = entry ? LECTURERS.find(l => l.id === entry.lecturerId) : null;
                        const cls = entry ? CLASSES.find(c => c.id === entry.classId) : null;

                        return (
                          <td key={room.id} className="p-2">
                            {entry ? (
                              <motion.div 
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="bg-blue-50 border border-blue-100 p-3 rounded-xl text-sm"
                              >
                                <div className="font-bold text-blue-900 mb-1">{cls?.name}</div>
                                <div className="text-blue-700 flex items-center gap-1.5 text-xs font-medium">
                                  <Users className="w-3 h-3" />
                                  {lecturer?.name}
                                </div>
                              </motion.div>
                            ) : (
                              <div className="h-16 border border-dashed border-slate-100 rounded-xl flex items-center justify-center text-slate-300 text-xs italic">
                                Trống
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {/* Spacer row between days */}
                  <tr className="h-2 bg-slate-100/30">
                    <td colSpan={ROOMS.length + 1}></td>
                  </tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
