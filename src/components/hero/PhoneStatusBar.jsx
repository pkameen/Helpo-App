import {
  BatteryFull,
  Signal,
  Wifi,
} from "lucide-react";

export default function PhoneStatusBar() {
  return (
    <div
      className="
        absolute
        top-0
        left-0
        right-0
        z-20
        flex
        items-center
        justify-between
        px-7
        pt-4
        text-[13px]
        font-semibold
        text-slate-900
        select-none
      "
    >
      {/* Time */}
      <span>9:41</span>

      {/* Right Icons */}
      <div className="flex items-center gap-1.5">
        <Signal className="h-4 w-4" />

        <Wifi className="h-4 w-4" />

        <BatteryFull className="h-4 w-4" />
      </div>
    </div>
  );
}