
import { useEffect, useState } from "react";

import {
  CalendarDays,
  IndianRupee,
  Clock,
  CheckCircle,
  RefreshCw,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import StatCard from "../components/dashboard/StatCard";
import BookingTable from "../components/dashboard/BookingTable";
// import BookingChart from "../components/dashboard/BookingChart";

import { getBookings } from "../services/bookingService";

import { Plus } from "lucide-react";
import BookingForm from "../components/bookings/BookingForm";

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showBookingForm, setShowBookingForm] = useState(false);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getBookings();
      setBookings(data);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load bookings. Please check your backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const total = bookings.length;

  const pending = bookings.filter(
    (b) => b.status === "Pending"
  ).length;

  const completed = bookings.filter(
    (b) => b.status === "Completed"
  ).length;

  const revenue = bookings.reduce(
    (sum, b) => sum + Number(b.amount || 0),
    0
  );

  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-5 md:p-8">
        <Header />

        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold">Overview</h2>
            <p className="text-sm text-gray-500 mt-1">
              Here's what's happening with your Puja bookings.
            </p>
          </div>


 <div className="flex flex-wrap items-center gap-3">
  <button
    onClick={() => setShowBookingForm(true)}
    className="flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
  >
    <Plus size={18} />
    Add Booking
  </button>

  <button
    onClick={fetchBookings}
    disabled={loading}
    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
  >
    <RefreshCw
      size={16}
      className={loading ? "animate-spin" : ""}
    />
    Refresh
  </button>
</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          <StatCard
            title="Total Bookings"
            value={loading ? "..." : total}
            subtitle="All recorded bookings"
            icon={CalendarDays}
          />

          <StatCard
            title="Total Revenue"
            value={
              loading
                ? "..."
                : `₹${revenue.toLocaleString("en-IN")}`
            }
            subtitle="From database bookings"
            icon={IndianRupee}
          />

          <StatCard
            title="Pending Bookings"
            value={loading ? "..." : pending}
            subtitle="Awaiting confirmation"
            icon={Clock}
          />

          <StatCard
            title="Completed Bookings"
            value={loading ? "..." : completed}
            subtitle="Successfully completed"
            icon={CheckCircle}
          />
        </div>
{/* Booking Analytics Chart */}
{/* <div className="mb-8">
  <BookingChart bookings={bookings} />
</div> */}


        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="text-sm font-medium text-red-700">
              {error}
            </p>
            <button
              onClick={fetchBookings}
              className="mt-2 text-sm font-semibold text-red-700 underline"
            >
              Try again
            </button>
          </div>
        )}

        {showBookingForm && (
  <BookingForm
    onClose={() => setShowBookingForm(false)}
    onSuccess={fetchBookings}
  />
)}

        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
            <RefreshCw
              size={28}
              className="mx-auto animate-spin text-amber-600"
            />
            <p className="mt-3 text-sm text-gray-500">
              Loading bookings from MongoDB...
            </p>
          </div>
        ) : !error ? (
          <BookingTable
            bookings={bookings}
            onRefresh={fetchBookings}
          />
        ) : null}
      </main>
    </div>
  );
}
