
import { Search, Bell, CalendarDays } from 'lucide-react'

export default function Header() {
  return (
    <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
      <div>
        <p className="text-sm text-gray-500">Welcome back, Admin</p>
        <h2 className="text-2xl font-bold mt-1">
          Dashboard Overview
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5">
          <Search size={17} className="text-gray-400" />
          <input
            placeholder="Search..."
            className="outline-none text-sm w-32"
          />
        </div>

        <button className="p-3 bg-white border border-gray-200 rounded-xl">
          <Bell size={19} />
        </button>

        <button className="flex items-center gap-2 bg-[#202a35] text-white px-4 py-3 rounded-xl text-sm">
          <CalendarDays size={17} />
          <span>Bookings</span>
        </button>
      </div>
    </header>
  )
}
