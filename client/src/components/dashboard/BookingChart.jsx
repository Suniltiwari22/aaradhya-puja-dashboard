
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function BookingChart({ bookings = [] }) {
  const chartData = [
    { name: "Pending", bookings: 0 },
    { name: "Confirmed", bookings: 0 },
    { name: "In Progress", bookings: 0 },
    { name: "Completed", bookings: 0 },
  ].map((item) => ({
    ...item,
    bookings: bookings.filter(
      (booking) => booking.status === item.name
    ).length,
  }));

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-slate-800">
          Booking Analytics
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Booking distribution by status
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Bar
              dataKey="bookings"
              name="Bookings"
              fill="#d97706"
              radius={[6, 6, 0, 0]}
              barSize={45}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
