
import { useState } from "react";
import { X } from "lucide-react";
import { updateBooking } from "../../services/bookingService";

export default function EditBookingForm({ booking, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    devoteeName: booking.devoteeName || "",
    email: booking.email || "",
    phone: booking.phone || "",
    pujaName: booking.pujaName || "",
    bookingDate: booking.bookingDate
      ? new Date(booking.bookingDate).toISOString().split("T")[0]
      : "",
    amount: booking.amount ?? "",
    status: booking.status || "Pending",
    address: booking.address || "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputClass =
    "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await updateBooking(booking._id, {
        ...formData,
        amount: Number(formData.amount),
      });

      await onSuccess();
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update booking"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Edit Booking
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Update booking information
            </p>
          </div>

          <button type="button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: "Devotee Name", name: "devoteeName", type: "text" },
            { label: "Phone", name: "phone", type: "text" },
            { label: "Email", name: "email", type: "email" },
            { label: "Booking Date", name: "bookingDate", type: "date" },
            { label: "Amount", name: "amount", type: "number" },
            { label: "Address", name: "address", type: "text" },
          ].map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                className={inputClass}
                required={field.name === "devoteeName" || field.name === "bookingDate" || field.name === "amount"}
                min={field.type === "number" ? "0" : undefined}
              />
            </div>
          ))}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Puja Name
            </label>
            <input
              name="pujaName"
              value={formData.pujaName}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Status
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

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-amber-600 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
