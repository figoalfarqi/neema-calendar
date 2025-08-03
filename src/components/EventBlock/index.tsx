import type { Event } from "@/data/events";
import { Ellipsis, Trash2, Edit } from "lucide-react";
import { useState, useRef, useEffect } from "react";

type EventBlockProps = {
  event: Event;
  innerRef?: React.Ref<HTMLDivElement>;
  onDelete?: (id: string) => void;
  onEdit?: (event: Event) => void;
  intervalMinutes: number;
  slotHeight: number;
};

export default function EventBlock({
  event,
  innerRef,
  onDelete,
  onEdit,
  intervalMinutes,
  slotHeight,
}: EventBlockProps) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function parseTime(timeStr: string): number {
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + m;
  }

  function getDuration(start: string, end: string): number {
    return parseTime(end) - parseTime(start);
  }

  const minutesFromStart = parseTime(event.startTime);
  const duration = getDuration(event.startTime, event.endTime);
  const pixelsPerMinute = slotHeight / intervalMinutes;

  const top = minutesFromStart * pixelsPerMinute + 1;
  const height = duration * pixelsPerMinute - 2.5;
  const overlapWidthPercent = 100 / event.overlapCount;
  const leftPercent = overlapWidthPercent * event.overlapOrder;

  const handleDelete = () => {
    setShowMenu(false);
    onDelete?.(event.id);
  };

  const handleEdit = () => {
    setShowMenu(false);
    onEdit?.(event);
  };

  return (
    <div
      ref={innerRef}
      className="absolute px-1 group"
      style={{
        top,
        height,
        width: `${overlapWidthPercent}%`,
        left: `${leftPercent}%`,
      }}
    >
      <div className="h-full bg-blue-500 hover:bg-blue-600 text-white text-xs p-1 rounded shadow-md overflow-visible relative transition-all duration-300">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="absolute top-1 right-1 text-white p-0.5 opacity-0 group-hover:opacity-100 cursor-pointer transition-all duration-300"
        >
          <Ellipsis size={16} />
        </button>
        {showMenu && (
          <div
            ref={menuRef}
            className="absolute right-0 top-6 bg-white shadow-lg rounded-md z-30 w-24 overflow-visible"
          >
            <button
              onClick={handleEdit}
              className="cursor-pointer w-full text-left px-3 py-2 text-sm hover:bg-gray-100 flex items-center gap-2 text-black"
            >
              <Edit size={14} />
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="cursor-pointer w-full text-left px-3 py-2 text-sm hover:bg-gray-100 flex items-center gap-2 text-red-600"
            >
              <Trash2 size={14} />
              Hapus
            </button>
          </div>
        )}

        <div className="h-full overflow-hidden p-1">
          <strong className="line-clamp-1">{event.title}</strong>
          <div className="line-clamp-1">
            {event.startTime} - {event.endTime}
          </div>
        </div>
      </div>
    </div>
  );
}
