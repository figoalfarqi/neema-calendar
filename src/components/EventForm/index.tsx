import { useEffect, useRef, useState } from "react";
import type { Staff } from "@/data/staff";
import type { Event } from "@/data/events";
import { nanoid } from "nanoid";
import { TextInput } from "../Form/TextInput";
import { SelectInput } from "../Form/SelectInput";
import { TimeInput } from "../Form/TimeInput";
import { Button } from "../Form/Button";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  staffList: Staff[];
  onSubmit: (event: Event) => void;
  initialEvent?: Event;
};

export default function EventModal({
  isOpen,
  onClose,
  staffList,
  onSubmit,
  initialEvent,
}: Props) {
  const isEditing = Boolean(initialEvent);

  const [title, setTitle] = useState(initialEvent?.title || "");
  const [staffId, setStaffId] = useState(initialEvent?.staffId || staffList[0]?.id || "");
  const [startTime, setStartTime] = useState(initialEvent?.startTime || "09:00");
  const [endTime, setEndTime] = useState(initialEvent?.endTime || "10:00");
  const [errors, setErrors] = useState({ title: "", time: "" });

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || !modalRef.current) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (e.target === modalRef.current) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (initialEvent) {
      setTitle(initialEvent.title);
      setStaffId(initialEvent.staffId);
      setStartTime(initialEvent.startTime);
      setEndTime(initialEvent.endTime);
    }
  }, [initialEvent]);

  const validateForm = () => {
    const newErrors = { title: "", time: "" };
    let isValid = true;

    if (!title.trim()) {
      newErrors.title = "Judul event harus diisi";
      isValid = false;
    }

    if (startTime >= endTime) {
      newErrors.time = "Waktu mulai harus sebelum waktu berakhir";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newEvent: Event = {
      id: initialEvent?.id || nanoid(),
      title,
      staffId,
      startTime,
      endTime,
      overlapOrder: initialEvent?.overlapOrder ?? 0,
      overlapCount: initialEvent?.overlapCount ?? 1,
    };

    onSubmit(newEvent);
    setTitle("");
    setErrors({ title: "", time: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-[2px] bg-black/5"
    >
      <div
        className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl text-center font-semibold mb-5">
          {isEditing ? "Edit Event" : "Tambah Event"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div>
            <TextInput
              placeholder="Judul Event"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors({ ...errors, title: "" });
              }}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-500">{errors.title}</p>
            )}
          </div>

          <SelectInput
            value={staffId}
            onChange={(e) => setStaffId(e.target.value)}
            options={staffList.map((s) => ({ value: s.id, label: s.name }))}
          />

          <div>
            <div className="flex gap-3">
              <TimeInput
                value={startTime}
                onChange={(e) => {
                  setStartTime(e.target.value);
                  if (errors.time) setErrors({ ...errors, time: "" });
                }}
              />
              <TimeInput
                value={endTime}
                onChange={(e) => {
                  setEndTime(e.target.value);
                  if (errors.time) setErrors({ ...errors, time: "" });
                }}
              />
            </div>
            {errors.time && (
              <p className="mt-1 text-xs text-red-500">{errors.time}</p>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <Button onClick={onClose} type="button" variant="ghost" className="border text-gray-700 hover:bg-gray-50">
              Batal
            </Button>
            <Button type="submit">
              {isEditing ? "Simpan" : "Tambah"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
