import { ScheduleEntry, Slot, Lecturer, Class, Room } from '../types';
import { SLOTS } from '../data/mockData';

/**
 * Calculates the gap in hours between two slots.
 */
function getGapInHours(slot1: Slot, slot2: Slot): number {
  const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
  const d1 = days.indexOf(slot1.day);
  const d2 = days.indexOf(slot2.day);

  // Convert to absolute minutes from start of week
  const getMinutes = (dayIdx: number, time: string) => {
    const [h, m] = time.split(':').map(Number);
    return dayIdx * 24 * 60 + h * 60 + m;
  };

  const end1 = getMinutes(d1, slot1.endTime);
  const start2 = getMinutes(d2, slot2.startTime);

  return (start2 - end1) / 60;
}

export function solveScheduling(
  lecturers: Lecturer[],
  classes: Class[],
  rooms: Room[],
  slots: Slot[]
): ScheduleEntry[] | null {
  const schedule: ScheduleEntry[] = [];

  // Heuristic: Sort classes to assign them one by one
  const classesToAssign = [...classes];

  function backtrack(classIdx: number): boolean {
    if (classIdx === classesToAssign.length) {
      return true;
    }

    const currentClass = classesToAssign[classIdx];

    // Try all slots
    for (const slot of slots) {
      // Try all rooms
      for (const room of rooms) {
        // Check room conflict
        const roomBusy = schedule.some(
          (s) => s.slotId === slot.id && s.roomId === room.id
        );
        if (roomBusy) continue;

        // Try all lecturers
        // Optimization: Sort lecturers by current load to distribute evenly
        const sortedLecturers = [...lecturers].sort((a, b) => {
          const loadA = schedule.filter((s) => s.lecturerId === a.id).length;
          const loadB = schedule.filter((s) => s.lecturerId === b.id).length;
          return loadA - loadB;
        });

        for (const lecturer of sortedLecturers) {
          // Check teacher conflict
          const teacherBusy = schedule.some(
            (s) => s.slotId === slot.id && s.lecturerId === lecturer.id
          );
          if (teacherBusy) continue;

          // Check rest time constraints (4h - 20h)
          const teacherSessions = schedule
            .filter((s) => s.lecturerId === lecturer.id)
            .map((s) => slots.find((sl) => sl.id === s.slotId)!)
            .concat(slot) // Add the new slot
            .sort((a, b) => {
              const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
              const dDiff = days.indexOf(a.day) - days.indexOf(b.day);
              if (dDiff !== 0) return dDiff;
              return a.period === 'Sáng' ? -1 : 1;
            });

          // Check consecutive gaps
          let validRest = true;
          for (let i = 0; i < teacherSessions.length - 1; i++) {
            const gap = getGapInHours(teacherSessions[i], teacherSessions[i + 1]);
            if (gap < 4 || gap > 20) {
              validRest = false;
              break;
            }
          }

          if (!validRest) continue;

          // Tentative assignment
          schedule.push({
            classId: currentClass.id,
            lecturerId: lecturer.id,
            roomId: room.id,
            slotId: slot.id,
          });

          if (backtrack(classIdx + 1)) {
            return true;
          }

          // Backtrack
          schedule.pop();
        }
      }
    }

    return false;
  }

  if (backtrack(0)) {
    return schedule;
  }

  return null;
}
