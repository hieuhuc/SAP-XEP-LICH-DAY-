import { useState, useEffect } from 'react';
import { User, ScheduleEntry } from './types';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import LecturerDashboard from './components/LecturerDashboard';
import { LogOut, GraduationCap } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [schedule, setSchedule] = useState<ScheduleEntry[]>([]);

  // Load schedule if it exists in local storage (mocking persistence)
  useEffect(() => {
    const saved = localStorage.getItem('university_schedule');
    if (saved) {
      try {
        setSchedule(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load schedule', e);
      }
    }
  }, []);

  // Save schedule when it changes
  useEffect(() => {
    if (schedule.length > 0) {
      localStorage.setItem('university_schedule', JSON.stringify(schedule));
    }
  }, [schedule]);

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-100">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-slate-900 block leading-tight">UniSched</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Smart System</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:block text-right">
              <p className="text-sm font-bold text-slate-900 leading-tight">{user.name}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                {user.role === 'admin' ? 'Quản trị viên' : 'Giảng viên'}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
              title="Đăng xuất"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="pb-12">
        {user.role === 'admin' ? (
          <AdminDashboard />
        ) : (
          <LecturerDashboard user={user} schedule={schedule} />
        )}
      </main>

      <footer className="max-w-[1600px] mx-auto px-6 py-8 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-sm">
          © 2026 Hệ thống Lập lịch Thông minh - Dành cho Cán bộ Giáo vụ
        </p>
      </footer>
    </div>
  );
}
