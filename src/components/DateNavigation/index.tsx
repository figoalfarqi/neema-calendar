import { useState } from "react";
import { ChevronLeft, ChevronRight, Settings2 } from "lucide-react";
import { Button } from "../Form/Button";
import { DateInput } from "../Form/DateInput";
import moment, { type Moment } from "moment";
import { TimeBlockSlider } from "../TimeBlockSlider";

type DateNavigationProps = {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  intervalMinutes: number;
  setIntervalMinutes: (val: number) => void;
};

export default function DateNavigation({
  selectedDate,
  setSelectedDate,
  intervalMinutes,
  setIntervalMinutes,
}: DateNavigationProps) {
  const [showSettings, setShowSettings] = useState(false);

  // Geser tanggal mundur/maju
  const changeDateBy = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  // Format nama hari, tanggal dalam bahasa Indonesia
  // const formatDate = (date: Date) => {
  //   return new Intl.DateTimeFormat("id-ID", {
  //     weekday: "short",
  //     day: "numeric",
  //     month: "long",
  //     year: "numeric",
  //   }).format(date);
  // };

  const getRelativeLabel = (target: Date): string => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(target);
    targetDate.setHours(0, 0, 0, 0);

    const diff = Math.round(
      (targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    switch (diff) {
      case -2:
        return "2 Hari Lalu";
      case -1:
        return "Kemarin";
      case 0:
        return "Hari Ini";
      case 1:
        return "Besok";
      case 2:
        return "Lusa";
      case 3:
        return "3 Hari Lagi";
      default:
        return `${diff < 0 ? -diff : diff} Hari ${diff > 0 ? "Lagi" : "Lalu"}`;
    }
  };

  const handleDateChange = (
    date: string | Moment | React.ChangeEvent<HTMLInputElement>
  ) => {
    let dateString: string;

    if (typeof date === "string") {
      dateString = date;
    } else if (moment.isMoment(date)) {
      dateString = date.format("YYYY-MM-DD");
    } else {
      dateString = date.target.value;
    }

    const newDate = new Date(dateString);
    if (!isNaN(newDate.getTime())) {
      setSelectedDate(newDate);
    }
  };

  return (
    <div className="flex flex-wrap fixed w-full left-0 top-0 gap-2 items-center px-4 py-2 border-b border-gray-400 bg-white z-[70]">
      <span className="border border-gray-400 px-3 py-1 rounded text-sm font-medium">
        {getRelativeLabel(selectedDate)}
      </span>

      <Button
        onClick={() => changeDateBy(-1)}
        variant="ghost"
        size="sm"
        className="border border-gray-400"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>

      <div className="relative z-[70]">
        {/* <Button
          onClick={() => setShowDatePicker(true)}
          variant="ghost"
          size="sm"
          className="border border-gray-400"
        >
          {formatDate(selectedDate)}
        </Button> */}
        <DateInput
          value={moment(selectedDate).format("ddd, DD MMM YYYY")}
          onChange={handleDateChange}
          dateFormat="ddd, DD MMM YYYY"
          timeFormat={false}
          className="text-sm border-gray-400 w-400"
        />
      </div>

      <Button
        onClick={() => changeDateBy(1)}
        variant="ghost"
        size="sm"
        className="border border-gray-400"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>

      <div className="relative z-[70]">
        <Button
          onClick={() => setShowSettings(!showSettings)}
          variant="ghost"
          size="sm"
          className="border border-gray-400"
        >
          <Settings2 className="w-5 h-5" />
        </Button>

        {showSettings && (
          <TimeBlockSlider
            value={intervalMinutes}
            onChange={(val) => setIntervalMinutes(val)}
            onClose={() => setShowSettings(false)}
            steps={[15, 30, 60]}
          />
        )}
      </div>
    </div>
  );
}
