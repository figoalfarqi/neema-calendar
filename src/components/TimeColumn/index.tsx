import { generateTimeSlots } from "@/utils/generateTimeSlots";

type TimeColumnProps = {
  intervalMinutes: number; // Array jam seperti ["00:00", "01:00", ..., "23:00"]
};

export default function TimeColumn({ intervalMinutes }: TimeColumnProps) {
  return (
    <div className="z-50 min-w-15 flex flex-col bg-white sticky left-0 z-10">
      {generateTimeSlots(intervalMinutes).map(
        (label, idx) =>
          (intervalMinutes != 60 ? idx % 3 == 0 : true ) && (
            <div
              key={idx}
              className={`${
                intervalMinutes == 60 ? "h-16" : "h-15"
              } border-b border-r border-gray-400  bg-white text-xs flex justify-center`}
            >
              {label}
            </div>
          )
      )}
    </div>
  );
}
