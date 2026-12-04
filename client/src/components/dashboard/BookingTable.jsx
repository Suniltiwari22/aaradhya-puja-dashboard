
import { useState } from "react";
import { Search, Eye, Pencil, Trash2, ArrowUpDown, X } from "lucide-react";
import { updateBookingStatus } from "../../services/bookingService";
import EditBookingForm from "../bookings/EditBookingForm";
import { deleteBooking } from "../../services/bookingService";

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  Confirmed: "bg-blue-50 text-blue-700",
  "In Progress": "bg-purple-50 text-purple-700",
  Completed: "bg-green-50 text-green-700",
};

export default function BookingTable({ bookings = [], onRefresh }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [editingBooking, setEditingBooking] = useState(null);

  const filteredBookings = bookings
    .filter((booking) => {
      const searchText = search.toLowerCase();

      return (
        booking.bookingId?.toLowerCase().includes(searchText) ||
        booking.devoteeName?.toLowerCase().includes(searchText) ||
        booking.pujaName?.toLowerCase().includes(searchText)
      );
    })
    .filter((booking) => {
      return statusFilter === "All" || booking.status === statusFilter;
    })
    .sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.bookingDate) - new Date(a.bookingDate);
      }

      if (sortBy === "oldest") {
        return new Date(a.bookingDate) - new Date(b.bookingDate);
      }

      if (sortBy === "amountHigh") {
        return b.amount - a.amount;
      }

      if (sortBy === "amountLow") {
        return a.amount - b.amount;
      }

      return 0;
    });

    //for edit booking
  const [updatingId, setUpdatingId] = useState(null);
  const [actionError, setActionError] = useState("");

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      setUpdatingId(bookingId);
      setActionError("");

      await updateBookingStatus(bookingId, newStatus);

      await onRefresh();
    } catch (error) {
      setActionError(
        error.response?.data?.message || "Unable to update booking status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // for deletion booking 
  const handleDeleteBooking = async (bookingId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this booking?"
  );

  if (!confirmDelete) return;

  try {
    setActionError("");

    await deleteBooking(bookingId);

    await onRefresh();
  } catch (error) {
    setActionError(
      error.response?.data?.message || "Unable to delete booking"
    );
  }
};



  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">

      {actionError && (
        <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {actionError}
        </p>
      )}

      {/* Table Header */}
      <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Recent Bookings
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor your puja bookings
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">

          {/* Search */}
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search bookings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-sm outline-none sm:w-44"
            />
          </div>

          {/* Status Filter */}

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          {/* Sorting */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="amountHigh">Amount: High to Low</option>
            <option value="amountLow">Amount: Low to High</option>
          </select>
        </div>
      </div>

      {/* Booking Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
              <th className="px-4 py-4">Booking ID</th>
              <th className="px-4 py-4">Devotee</th>
              <th className="px-4 py-4">Puja</th>
              <th className="px-4 py-4">Date</th>
              <th className="px-4 py-4">Amount</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <tr
                  key={booking._id || booking.bookingId}
                  className="border-b border-slate-50 transition hover:bg-amber-50/30"
                >
                  <td className="px-4 py-4 text-sm font-semibold text-amber-700">
                    {booking.bookingId}
                  </td>

                  <td className="px-4 py-4 text-sm font-medium text-slate-700">
                    {booking.devoteeName}
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {booking.pujaName}
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {new Date(booking.bookingDate).toLocaleDateString("en-IN")}
                  </td>

                  <td className="px-4 py-4 text-sm font-semibold text-slate-800">
                    ₹{Number(booking.amount).toLocaleString("en-IN")}
                  </td>

                  <td className="px-4 py-4">
                    <select
                      value={booking.status}
                      disabled={updatingId === booking._id}
                      onChange={(e) =>
                        handleStatusChange(booking._id, e.target.value)
                      }
                      className={`rounded-full border-0 px-3 py-2 text-xs font-semibold outline-none cursor-pointer disabled:opacity-50 ${statusStyles[booking.status] || "bg-slate-100 text-slate-600"
                        }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedBooking(booking)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-amber-100 hover:text-amber-700"
                        title="View booking details"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() => setEditingBooking(booking)}
                        className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                        title="Edit booking"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteBooking(booking._id)}
                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                        title="Delete booking"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="py-12 text-center text-sm text-slate-400">
                  No bookings found. Try another search or filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm text-slate-500">
        Showing {filteredBookings.length} of {bookings.length} bookings
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">
                Booking Details
              </h3>

              <button
                onClick={() => setSelectedBooking(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              {[
                ["Booking ID", selectedBooking.bookingId],
                ["Devotee Name", selectedBooking.devoteeName],
                ["Puja Name", selectedBooking.pujaName],
                ["Booking Date", new Date(selectedBooking.bookingDate).toLocaleDateString("en-IN")],
                ["Amount", `₹${Number(selectedBooking.amount).toLocaleString("en-IN")}`],
                ["Status", selectedBooking.status],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                  <span className="text-sm text-slate-500">{label}</span>
                  <span className="text-right text-sm font-semibold text-slate-800">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedBooking(null)}
              className="mt-6 w-full rounded-xl bg-amber-600 py-3 font-semibold text-white transition hover:bg-amber-700"
            >
              Close Details
            </button>

          </div>
        </div>
      )}

      {/* Edit Booking Modal */}
      {editingBooking && (
        <EditBookingForm
          booking={editingBooking}
          onClose={() => setEditingBooking(null)}
          onSuccess={onRefresh}
        />
      )}

    </div>
  );
}
