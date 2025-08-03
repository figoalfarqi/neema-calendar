export type Event = {
  id: string;
  title: string;
  staffId: string;
  startTime: string; // Format: "HH:mm"
  endTime: string;   // Format: "HH:mm"
  overlapOrder: number;
  overlapCount: number;
};

export const eventList: Event[] = [
  {
    id: 'e1',
    title: 'Meeting A',
    staffId: '1',
    startTime: '09:00',
    endTime: '10:00',
    overlapOrder: 0,
    overlapCount: 1,
  },
  {
    id: 'e2',
    title: 'Call with client',
    staffId: '2',
    startTime: '09:30',
    endTime: '11:00',
    overlapOrder: 0,
    overlapCount: 2,
  },
  {
    id: 'e3',
    title: 'Design Review',
    staffId: '2',
    startTime: '10:00',
    endTime: '11:00',
    overlapOrder: 1,
    overlapCount: 2,
  },
];
