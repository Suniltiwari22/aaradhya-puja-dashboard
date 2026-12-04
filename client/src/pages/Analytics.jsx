
import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import BookingChart from "../components/dashboard/BookingChart";
import { getBookings } from "../services/bookingService";

export default function Analytics() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getBookings();
        setBookings(data);
      } catch (err) {
        console.error("Analytics error:", err);
        setError("Unable to load booking analytics.");
      } finally {
        setLoading(false);
      }
    };

    const downloadCSV = () => {
  const headers = [
    "Booking ID",
    "Devotee Name",
    "Puja",
    "Date",
    "Amount",
    "Status",
  ];

  const rows = filteredBookings.map((booking) => [
    booking._id,
    booking.devoteeName,
    booking.pujaName,
    booking.date,
    booking.amount,
    booking.status,
  ]);

  const csvContent = [
    headers,
    ...rows,
  ]
    .map((row) =>
      row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "puja-booking-report.csv";
  link.click();

  URL.revokeObjectURL(url);
};

    fetchBookings();
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8">
        <Header />

        <div className="mb-7">
          <h2 className="text-2xl font-bold text-slate-800">
            Analytics
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Analyze your Puja booking performance.
          </p>
        </div>

        {loading ? (
          <p>Loading analytics...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          
<>
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
    <div className="bg-white rounded-2xl p-5 shadow-sm border">
      <p className="text-sm text-gray-500">Total Bookings</p>
      <h3 className="text-2xl font-bold mt-2">{bookings.length}</h3>
    </div>

    <div className="bg-white rounded-2xl p-5 shadow-sm border">
      <p className="text-sm text-gray-500">Total Revenue</p>
      <h3 className="text-2xl font-bold mt-2">
        ₹{bookings.reduce((sum, b) => sum + Number(b.amount || 0), 0).toLocaleString("en-IN")}
      </h3>
    </div>

    <div className="bg-white rounded-2xl p-5 shadow-sm border">
      <p className="text-sm text-gray-500">Pending Bookings</p>
      <h3 className="text-2xl font-bold mt-2">
        {bookings.filter((b) => b.status === "Pending").length}
      </h3>
    </div>

    <div className="bg-white rounded-2xl p-5 shadow-sm border">
      <p className="text-sm text-gray-500">Completed Bookings</p>
      <h3 className="text-2xl font-bold mt-2">
        {bookings.filter((b) => b.status === "Completed").length}
      </h3>
    </div>
  </div>

  <BookingChart bookings={bookings} />


<div className="bg-white rounded-2xl border shadow-sm p-6 mt-8">
  <h3 className="text-lg font-bold text-slate-800 mb-5">
    Booking Status Breakdown
  </h3>

  {["Pending", "Confirmed", "In Progress", "Completed"].map((status) => {
    const count = bookings.filter((b) => b.status === status).length;
    const percentage =
      bookings.length > 0
        ? Math.round((count / bookings.length) * 100)
        : 0;

    return (
      <div key={status} className="mb-5">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium text-slate-700">{status}</span>
          <span className="text-slate-500">
            {count} bookings ({percentage}%)
          </span>
        </div>

        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-500 rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
        
      </div>
    );

    
  })}
</div>

</>

        )}
      </main>
    </div>
  );
}
