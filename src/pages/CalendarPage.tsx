import { staffList } from "@/data/staff";
import { eventList, type Event } from "@/data/events";
import TimeColumn from "@/components/TimeColumn";
import StaffHeader from "@/components/StaffHeader";
import EventBlock from "@/components/EventBlock";
import NowLine from "@/components/NowLine";
import { useEffect, useRef, useState } from "react";
import EventListPanel from "@/components/EventListPanel";
import DateNavigation from "@/components/DateNavigation";
import BottomNav from "@/components/BottomNav";
import EventModal from "@/components/EventForm";
import { generateTimeSlots } from "@/utils/generateTimeSlots";
import { CalendarDays } from "lucide-react";

function assignOverlapMetadata(events: Event[]): Event[] {
  const grouped: Record<string, Event[]> = {};

  events.forEach((event) => {
    if (!grouped[event.staffId]) grouped[event.staffId] = [];
    grouped[event.staffId].push(event);
  });

  const updatedEvents: Event[] = [];

  for (const staffId in grouped) {
    const staffEvents = grouped[staffId];

    staffEvents.sort((a, b) => a.startTime.localeCompare(b.startTime));

    const active: Event[] = [];

    staffEvents.forEach((event) => {
      for (let i = active.length - 1; i >= 0; i--) {
        if (active[i].endTime <= event.startTime) {
          active.splice(i, 1);
        }
      }

      active.push(event);

      active.forEach((e, index) => {
        e.overlapCount = active.length;
        e.overlapOrder = index;
      });
    });

    updatedEvents.push(...staffEvents);
  }

  return updatedEvents;
}

export default function CalendarPage() {
  const [events, setEvents] = useState<Event[]>(eventList);
  const eventRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [intervalMinutes, setIntervalMinutes] = useState(60);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [vScroll, setVScroll] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const [showEventListPanel, setShowEventListPanel] = useState(false);

  const dateNow = new Date();

  // const [hoveredSlotIndex, setHoveredSlotIndex] = useState<number | null>(null);

  // const handleScrollToEvent = (eventId: string) => {
  //   const el = eventRefs.current[eventId];
  //   if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  // };

  // const addEvent = (newEvent: Event) => {
  //   setEvents((prev) => [...prev, newEvent]);
  // };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  // const baseSlotHeight = 64;
  const slotHeight = intervalMinutes == 60 ? 64 : 60;

  const containerRef = useRef<HTMLDivElement>(null);

  // const [hasScrollX, setHasScrollX] = useState(false);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (el && el.scrollWidth > el.clientWidth) {
      console.log("Scroll horizontal aktif!");
      setVScroll(true);
    } else {
      console.log("Tidak ada scroll horizontal.");
      setVScroll(false);
    }
  }, [width]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const resizeObserver = new ResizeObserver(() => {
      // const hasScroll = el.scrollWidth > el.clientWidth;
      // setHasScrollX(hasScroll);
      setWidth(el.clientWidth);
    });

    resizeObserver.observe(el);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div className="overflow-auto h-screen" ref={containerRef}>
      <div className="sticky top-[47.2px] z-[60]">
        <DateNavigation
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          intervalMinutes={intervalMinutes}
          setIntervalMinutes={setIntervalMinutes}
        />
        <div className={`bg-white flex border-b border-gray-400 ${vScroll && "w-max"}`}>
          <div className="min-w-15" />
          <StaffHeader staffList={staffList} />
        </div>
      </div>
      <div className="flex mt-[46.7px] mb-[45px]">
        <TimeColumn intervalMinutes={intervalMinutes} />

        <div className="relative flex-1 flex">
          {staffList.map((staff) => (
            <div
              key={staff.id}
              className="flex-1 min-w-[300px] border-r border-gray-400 relative"
            >
              {generateTimeSlots(intervalMinutes).map((time, i, arr) => (
                // <div key={i} className="h-16 border-b border-red-500 " >

                // </div>
                <div
                  key={i}
                  className={`${intervalMinutes == 60 ? "h-16" : "h-5"} ${
                    (intervalMinutes != 60 ? i % 3 == 2 : true) &&
                    "border-b border-gray-400"
                  } relative group p-[1px] hover:z-40`}
                  // onMouseEnter={() => {
                  //   setHoveredSlotIndex(i);
                  // }}
                  // onMouseLeave={() => setHoveredSlotIndex(null)}
                >
                  <div
                    className={`z-40 group-hover:bg-violet-100/80 border border-violet-300/80 text-violet-500/80 w-full h-full pl-[4px] rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
                  >
                    {time} - {arr[i + 1]}
                  </div>
                </div>
              ))}

              {events
                .filter((event) => event.staffId === staff.id)
                .map((event) => (
                  <EventBlock
                    key={event.id}
                    event={event}
                    innerRef={(el) => void (eventRefs.current[event.id] = el)}
                    onDelete={deleteEvent}
                    onEdit={(event) => {
                      setSelectedEvent(event);
                      setShowAddModal(false);
                    }}
                    intervalMinutes={intervalMinutes}
                    slotHeight={slotHeight}
                  />
                ))}
            </div>
          ))}

          <EventModal
            isOpen={showAddModal || selectedEvent !== null}
            onClose={() => {
              setShowAddModal(false);
              setSelectedEvent(null);
            }}
            staffList={staffList}
            initialEvent={selectedEvent ?? undefined}
            onSubmit={(submittedEvent) => {
              let updatedEvents: Event[];

              if (selectedEvent) {
                updatedEvents = events.map((e) =>
                  e.id === submittedEvent.id ? submittedEvent : e
                );
              } else {
                updatedEvents = [...events, submittedEvent];
              }

              const withOverlap = assignOverlapMetadata(updatedEvents);

              setEvents(withOverlap);
              setShowAddModal(false);
              setSelectedEvent(null);
            }}
          />

          <BottomNav
            active="calendar"
            onAddEvent={() => setShowAddModal(true)}
          />

          {dateNow.getFullYear() === selectedDate.getFullYear() &&
            dateNow.getMonth() === selectedDate.getMonth() &&
            dateNow.getDate() === selectedDate.getDate() && <NowLine intervalMinutes={intervalMinutes} />}

          <button
            onClick={() => setShowEventListPanel(true)}
            className="fixed bottom-15 cursor-pointer right-5 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition"
            title="Show Event List"
          >
            <CalendarDays className="w-5 h-5" />
          </button>

          {showEventListPanel && (
            <EventListPanel
              events={events}
              setShowEventListPanel = {setShowEventListPanel}
              onSelect={(eventId) => {
                const el = eventRefs.current[eventId];
                if (el)
                  el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
