export const generateTimeSlots = (interval: number): string[] => {
    const slots: string[] = [];
    let myinterval = 60;
    if (interval != 60) myinterval = interval / 3;
    for (let h = 0; h < 24; h++) {
        for (let m = 0; m < 60; m += myinterval) {
            const label = `${String(h).padStart(2, "0")}:${String(m).padStart(
                2,
                "0"
            )}`;
            slots.push(label);
        }
    }
    return slots;
}