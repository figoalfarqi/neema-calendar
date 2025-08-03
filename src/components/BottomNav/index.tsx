// components/BottomNav.tsx
import {
  Calendar1,
  MoveUpRight,
  Plus,
  BookOpen,
  LayoutGrid,
} from "lucide-react";

type BottomNavProps = {
  active: "calendar" | "stonks" | "book" | "grid";
  onAddEvent: () => void;
};

export default function BottomNav({ active, onAddEvent }: BottomNavProps) {
  const buttonClass = (key: string) =>
    `flex flex-col items-center py-2 text-xs ${
      active === key ? "text-blue-600" : "text-gray-500"
    }`;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[-1px_-1px_20px_rgba(0,0,0,0.1)] border-gray-300 z-50 flex justify-center">
      <div className="max-w-[500px] w-[500px] flex justify-around items-center">
        <button className={`${buttonClass("calendar")} w-10 h-10 cursor-pointer`}>
          <Calendar1 className="w-7 h-7" />
        </button>

        <button className={`${buttonClass("stonks")} w-10 h-10 cursor-pointer`}>
          <MoveUpRight className="w-7 h-7" />
        </button>

        <button
          onClick={onAddEvent}
          className="flex flex-col items-center py-[6px] cursor-pointer"
        >
          <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
            <Plus className="w-7 h-7" />
          </div>
        </button>
        <button className={`${buttonClass("book")} w-10 h-10 cursor-pointer`}>
          <BookOpen className="w-7 h-7" />
        </button>

        <button className={`${buttonClass("grid")} w-10 h-10 cursor-pointer`}>
          <LayoutGrid className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
}
