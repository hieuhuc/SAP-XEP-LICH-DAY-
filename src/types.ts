export type Day = 'Thứ 2' | 'Thứ 3' | 'Thứ 4' | 'Thứ 5' | 'Thứ 6';
export type Period = 'Sáng' | 'Chiều';

export interface Slot {
  id: string;
  day: Day;
  period: Period;
  startTime: string;
  endTime: string;
}

export interface Lecturer {
  id: string;
  name: string;
  username: string;
  password: string;
}

export interface Class {
  id: string;
  name: string;
}

export interface Room {
  id: string;
  name: string;
}

export interface ScheduleEntry {
  classId: string;
  lecturerId: string;
  roomId: string;
  slotId: string;
}

export interface User {
  id: string;
  role: 'admin' | 'lecturer';
  name: string;
}
