import type { Event } from "@/data/events";
import { X } from "lucide-react";

type Props = {
  events: Event[];
  onSelect: (eventId: string) => void;
  setShowEventListPanel: React.Dispatch<React.SetStateAction<boolean>>
};

export default function EventListPanel({ events, onSelect, setShowEventListPanel }: Props) {
  return (
    <div className="fixed z-[70] top-0 right-0 w-72 h-full overflow-y-auto border-l border-gray-200 p-5 bg-white shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold">Event List</h2>
        <X className="w-5 h-5 cursor-pointer hover:text-red-500" onClick={() => setShowEventListPanel(false)} />
      </div>
      <ul className="space-y-2">
        {events.map((event) => (
          <li
            key={event.id}
            onClick={() => onSelect(event.id)}
            className="cursor-pointer text-sm  hover:bg-blue-500 p-2 rounded transition group"
          >
            <span className="font-medium text-blue-600 group-hover:text-white">{event.title}</span>
            <div className="text-xs text-gray-500 group-hover:text-white">{event.startTime} - {event.endTime}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
