import { useState } from "react";
import { Newspaper, Sparkles, Globe, Bookmark } from "lucide-react";

const items = [
  { label: "Feed", icon: Newspaper },
  { label: "My Posts", icon: Sparkles },
  { label: "Community", icon: Globe },
  { label: "Saved", icon: Bookmark },
];

export default function Sidebar() {
  const [active, setActive] = useState("Feed");

  return (
    <div className="w-64 rounded-3xl bg-white p-3 shadow-lg">
      {items.map((item) => (
        <button
          key={item.label}
          onClick={() => setActive(item.label)}
          className={
            item.label === active
              ? "flex w-full items-center gap-3 rounded-2xl bg-blue-50 px-4 py-3 text-base font-bold text-blue-500"
              : "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-base font-bold text-slate-700 hover:bg-slate-50"
          }
        >
          <item.icon size={22} />
          {item.label}
        </button>
      ))}
    </div>
  );
}