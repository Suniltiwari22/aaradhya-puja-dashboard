
import {
  LayoutDashboard,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  HandHeart,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Bookings", path: "/bookings", icon: CalendarDays },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#202a35] text-white p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-[#d9b66f] p-2 rounded-xl text-[#202a35]">
          <HandHeart size={25} />
        </div>

        <div>
          <h1 className="font-bold text-xl">Aaradhya</h1>
          <p className="text-xs text-gray-400">ADMIN PORTAL</p>
        </div>
      </div>

      <p className="text-xs text-gray-400 uppercase mb-4">Main Menu</p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl text-sm transition ${
                  isActive
                    ? "bg-[#d9b66f] text-[#202a35] font-semibold"
                    : "text-gray-300 hover:bg-white/10"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/10 pt-5">
        <button className="flex items-center gap-3 text-gray-300 text-sm">
          <Settings size={19} />
          Settings
        </button>

        <div className="mt-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#d9b66f] text-[#202a35] flex items-center justify-center font-bold">
            A
          </div>

          <div>
            <p className="text-sm font-semibold">Admin</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
