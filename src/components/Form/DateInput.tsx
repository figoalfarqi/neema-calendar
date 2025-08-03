import { forwardRef } from "react";
import Datetime from "react-datetime";
import moment, { type Moment } from "moment";
import { CalendarDays, ChevronDown } from "lucide-react";
import "react-datetime/css/react-datetime.css";

moment.updateLocale("id", {
  months:
    "Januari_Februari_Maret_April_Mei_Juni_Juli_Agustus_September_Oktober_November_Desember".split(
      "_"
    ),
  monthsShort: "Jan_Feb_Mar_Apr_Mei_Jun_Jul_Agu_Sep_Okt_Nov_Des".split("_"),
  weekdays: "Minggu_Senin_Selasa_Rabu_Kamis_Jumat_Sabtu".split("_"),
  weekdaysShort: "Min_Sen_Sel_Rab_Kam_Jum_Sab".split("_"),
  weekdaysMin: "Mg_Sn_Sl_Rb_Km_Jm_Sb".split("_"),
});

type DateInputProps = {
  value?: string | Date | Moment;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  dateFormat?: string;
  timeFormat?: boolean | string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export const DateInput = forwardRef<HTMLDivElement, DateInputProps>(
  (
    {
      value = "",
      onChange,
      placeholder = "Pilih tanggal",
      disabled = false,
      className = "",
      dateFormat = "ddd, DD MMM YYYY", 
      timeFormat = false,
      ...props
    },
    ref
  ) => {
    const baseClasses = "border w-full pl-10 pr-8 py-1 rounded transition-all";
    const focusClasses =
      "focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500";
    const disabledClasses = "bg-gray-100 cursor-not-allowed opacity-75";
    const combinedClasses = `${baseClasses} ${focusClasses} ${
      disabled ? disabledClasses : "bg-white"
    } ${className}`;

    const handleChange = (momentObj: string | Moment) => {
      if (!onChange) return;

      if (typeof momentObj === "string") {
        onChange(momentObj);
      } else {
        const formattedDate = timeFormat
          ? momentObj.format(
              `${dateFormat} ${timeFormat === true ? "HH:mm" : timeFormat}`
            )
          : momentObj.format(dateFormat);
        onChange(formattedDate);
      }
    };

    const getDatetimeValue = () => {
      if (!value) return undefined;
      if (moment.isMoment(value)) return value;
      if (typeof value === "string")
        return moment(value, dateFormat).isValid()
          ? moment(value, dateFormat)
          : undefined;
      return moment(value);
    };

    const datetimeValue = getDatetimeValue();

    return (
      <div className="relative w-full" ref={ref}>
        <Datetime
          value={datetimeValue}
          onChange={handleChange}
          dateFormat={dateFormat}
          timeFormat={timeFormat}
          locale="id"
          inputProps={{
            placeholder,
            disabled,
            className: combinedClasses,
            ...props,
          }}
          closeOnSelect
          renderInput={(props) => (
            <div className="relative">
              <input {...props} />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <CalendarDays className="h-4 w-4" />
              </div>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <ChevronDown className="h-4 w-4" />
              </div>
            </div>
          )}
        />
      </div>
    );
  }
);

DateInput.displayName = "DateInput";
