import { useEffect, useRef, useState } from "react";
type TimeBlockSliderProps = {
  value: number;
  onChange: (value: number) => void;
  onClose: () => void;
  steps?: number[];
  positions?: string[];
  translates?: string[];
  className?: string;
};

export const TimeBlockSlider = ({
  value,
  onChange,
  onClose,
  steps = [15, 30, 60],
  positions = ["left-0", "left-[33%]", "left-[100%]"],
  translates = ["-translate-x-[0%]", "-translate-x-[33%]", "-translate-x-[100%]"],
  className = "",
}: TimeBlockSliderProps) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentValue, setCurrentValue] = useState(value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sliderRef.current &&
        !sliderRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const getClosestStep = (val: number) => {
    return steps.reduce((prev, curr) =>
      Math.abs(curr - val) < Math.abs(prev - val) ? curr : prev
    );
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value);
    const closestStep = getClosestStep(newValue);
    setCurrentValue(closestStep);
  };

  const handleMouseUp = () => {
    onChange(currentValue);
  };

  return (
    <div
      ref={sliderRef}
      className={`absolute right-0 mt-2 bg-white shadow-lg rounded-md border border-gray-200 z-50 w-64 p-4 ${className}`}
    >
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Time Block</span>
          <span className="text-sm font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded-md">
            {currentValue} menit
          </span>
        </div>

        <input
          type="range"
          min={Math.min(...steps)}
          max={Math.max(...steps)}
          value={currentValue}
          onChange={handleSliderChange}
          onMouseUp={handleMouseUp}
          onTouchEnd={handleMouseUp}
          className="h-2 w-full bg-gray-200 px-1 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />

        <div className="relative mt-1">
          {steps.map((val, idx) => {
            return (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setCurrentValue(val);
                  onChange(val);
                }}
                className={`absolute ${positions[idx]} ${translates[idx]} text-xs px-1 py-0.5 rounded ${
                  currentValue === val
                    ? "font-bold text-blue-600 bg-blue-50"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {val}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
