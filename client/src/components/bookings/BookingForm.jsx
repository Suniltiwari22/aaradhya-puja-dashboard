
import { useState } from "react";
import { X, CalendarDays, IndianRupee } from "lucide-react";
import { createBooking } from "../../services/bookingService";

export default function BookingForm({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    devoteeName: "",
    email: "",
    phone: "",
    pujaName: "",
    bookingDate: "",
    amount: "",
    status: "Pending",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const bookingData = {
        ...formData,
        bookingId: `AS-${Date.now()}`,
        amount: Number(formData.amount),
      };

      await createBooking(bookingData);

      await onSuccess();
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create booking"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Add New Booking
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter devotee and puja booking details
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid gap-4 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Devotee Name *
              </label>
              <input
                name="devoteeName"
                value={formData.devoteeName}
                onChange={handleChange}
                placeholder="Enter devotee name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Phone Number
              </label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Puja Name *
              </label>
              <select
                name="pujaName"
                value={formData.pujaName}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Puja</option>
                <option value="Rudrabhishek Puja">Rudrabhishek Puja</option>
                <option value="Satyanarayan Puja">Satyanarayan Puja</option>
                <option value="Mahamrityunjaya Jaap">Mahamrityunjaya Jaap</option>
                <option value="Ganesh Puja">Ganesh Puja</option>
                <option value="Navgraha Shanti Puja">Navgraha Shanti Puja</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Booking Date *
              </label>
              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-3 top-3.5 text-slate-400"
                />
                <input
                  type="date"
                  name="bookingDate"
                  value={formData.bookingDate}
                  onChange={handleChange}
                  className={`${inputClass} pl-10`}
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Amount (₹) *
              </label>
              <div className="relative">
                <IndianRupee
                  size={18}
                  className="absolute left-3 top-3.5 text-slate-400"
                />
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="Enter amount"
                  min="0"
                  className={`${inputClass} pl-10`}
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Booking Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Address
              </label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter address"
                className={inputClass}
              />
            </div>

          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Create Booking"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}
