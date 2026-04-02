import { Lecturer, Class, Room, Slot, Day, Period } from './types';

export const LECTURERS: Lecturer[] = Array.from({ length: 15 }, (_, i) => ({
  id: `L${i + 1}`,
  name: `Giảng viên ${i + 1}`,
  username: `gv${i + 1}`,
  password: '123',
}));

export const CLASSES: Class[] = Array.from({ length: 20 }, (_, i) => ({
  id: `C${i + 1}`,
  name: `Lớp học ${i + 1}`,
}));

export const ROOMS: Room[] = Array.from({ length: 6 }, (_, i) => ({
  id: `R${i + 1}`,
  name: `Phòng ${i + 1}`,
}));

const DAYS: Day[] = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];

export const SLOTS: Slot[] = DAYS.flatMap((day) => [
  {
    id: `${day}-Sáng`,
    day,
    period: 'Sáng' as Period,
    startTime: '07:00',
    endTime: '11:15',
  },
  {
    id: `${day}-Chiều`,
    day,
    period: 'Chiều' as Period,
    startTime: '13:00',
    endTime: '16:30',
  },
]);
