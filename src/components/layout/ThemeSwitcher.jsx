import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

// Round button at the left end of the dock: tap to switch between Light and Dark.
export default function ThemeSwitcher() {
  const { mode, setMode } = useTheme();
  const next = mode === "dark" ? "light" : "dark";
  const Icon = mode === "dark" ? Moon : Sun;

  return (
    <button
      onClick={() => setMode(next)}
      aria-label={`Theme: ${mode}. Switch to ${next}`}
      title={`Switch to ${next} mode`}
      className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-b from-[#3d3d42] to-[#222226] text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_6px_12px_rgba(0,0,0,0.5)] transition active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-12 sm:w-12"
    >
      <Icon size={20} />
    </button>
  );
}
