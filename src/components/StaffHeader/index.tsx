import type { Staff } from "@/data/staff";

type StaffHeaderProps = {
  staffList: Staff[];
};

function getInitials(name: string): string {
  const words = name.trim().split(" ");
  if (words.length === 1) {
    return words[0].slice(0, 1).toUpperCase() + words[0].slice(1, 2);
  } else {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
}

export default function StaffHeader({ staffList }: StaffHeaderProps) {
  return (
    <div className="z-[60] flex flex-1 shrink-0 bg-amber-300">
      {staffList.map((staff) => (
        <div
          key={staff.id}
          className="flex-1 min-w-[300px] px-2 py-2 bg-white text-center text-sm font-medium text-gray-700"
        >
          <div className="flex flex-col items-center gap-2">
            {staff.avatar ? (
              <img
                src={staff.avatar}
                alt={staff.name}
                className="w-[46px] h-[46px] rounded-full object-cover"
              />
            ) : (
              <div className="border-gray-300 p-[1.5px] border-[1.5px] rounded-full ">
                <div className="w-10 h-10 rounded-full bg-blue-300 text-blue-500 flex items-center justify-center text-sm font-semibold">
                  <div className="leading-[10px] text-sm">{getInitials(staff.name)}</div>
                </div>
              </div>
            )}

            <div>{staff.name}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
