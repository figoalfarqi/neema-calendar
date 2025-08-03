import { Clock } from "lucide-react";
import Datetime from "react-datetime";
import moment, {type Moment } from "moment";
import "react-datetime/css/react-datetime.css";

type TimeInputProps = {
  value?: string;
  onChange?: (e: { target: { value: string; name?: string } }) => void;
  name?: string;
  placeholder?: string;
};

export function TimeInput({
  value = "",
  onChange,
  ...props
}: TimeInputProps) {
  const handleChange = (momentObj: string | Moment) => {
    if (onChange) {
      const timeString = typeof momentObj === 'string' 
        ? momentObj 
        : momentObj.format('HH:mm');
      
      onChange({
        target: {
          value: timeString,
          name: props.name
        }
      });
    }
  };

  // Convert string value to Moment object if it's a valid time
  const momentValue = value && moment(value, 'HH:mm').isValid() 
    ? moment(value, 'HH:mm') 
    : null;

  return (
    <div className="relative w-full">
      <Datetime
        value={momentValue || ''}
        onChange={handleChange}
        dateFormat={false}
        timeFormat="HH:mm"
        inputProps={{
          className: "appearance-none w-full px-3 py-2 pr-8 rounded border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white",
          placeholder: props.placeholder,
          name: props.name
        }}
        closeOnSelect
      />
      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
        <Clock className="h-4 w-4 text-gray-500" />
      </div>
    </div>
  );
}