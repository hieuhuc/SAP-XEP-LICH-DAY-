import React from 'react';
import { Calendar, BookOpen, Clock, MapPin } from 'lucide-react';
import { LECTURERS, CLASSES, ROOMS, SLOTS } from '../data/mockData';
import { ScheduleEntry, User, Day, Period } from '../types';
import { motion } from 'motion/react';

interface LecturerDashboardProps {
  user: User;
  schedule: ScheduleEntry[];
}

export default function LecturerDashboard({ user, schedule }: LecturerDashboardProps) {
  const mySchedule = schedule.filter((s) => s.lecturerId === user.id);
  
  const days: Day[] = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
  const periods: Period[] = ['Sáng', 'Chiều'];

  const getEntry = (day: Day, period: Period) => {
    const slotId = `${day}-${period}`;
    return mySchedule.find((s) => s.slotId === slotId);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Chào mừng, {user.name}</h1>
        <p className="text-slate-500">Xem lịch giảng dạy cá nhân của bạn trong tuần</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
            <BookOpen className="text-blue-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Số lớp phụ trách</p>
            <p className="text-2xl font-bold text-slate-900">{mySchedule.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
            <Clock className="text-amber-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Trạng thái lịch</p>
            <p className="text-2xl font-bold text-slate-900">
              {schedule.length > 0 ? 'Đã có lịch' : 'Chưa có lịch'}
            </p>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
        <Calendar className="w-5 h-5 text-blue-600" />
        Lịch Giảng Dạy Trong Tuần
      </h2>

      <div className="space-y-4">
        {days.map((day) => (
          <div key={day} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-6 py-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-700">{day}</h3>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {periods.map((period) => {
                const entry = getEntry(day, period);
                const cls = entry ? CLASSES.find(c => c.id === entry.classId) : null;
                const room = entry ? ROOMS.find(r => r.id === entry.roomId) : null;

                return (
                  <div key={period} className={`p-4 rounded-xl border transition-all ${
                    entry 
                      ? 'bg-blue-50 border-blue-100' 
                      : 'bg-slate-50/50 border-slate-100 border-dashed'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                        entry ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-500'
                      }`}>
                        {period}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        {period === 'Sáng' ? '07:00 - 11:15' : '13:00 - 16:30'}
                      </span>
                    </div>
                    
                    {entry ? (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <h4 className="font-bold text-blue-900 text-lg mb-2">{cls?.name}</h4>
                        <div className="flex items-center gap-4 text-sm text-blue-700">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4" />
                            {room?.name}
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="text-slate-400 text-sm italic py-2">
                        Không có lịch dạy
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
