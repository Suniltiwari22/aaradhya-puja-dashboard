
import asyncHandler from "express-async-handler";
import Booking from "../models/Booking.js";

// @desc Get all bookings
// @route GET /api/bookings
export const getBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: bookings.length,
    data: bookings,
  });
});

// @desc Get single booking
// @route GET /api/bookings/:id
export const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  res.status(200).json({
    success: true,
    data: booking,
  });
});


//Create Booking 
export const createBooking = asyncHandler(async (req, res) => {
  const {
    bookingId,
    devoteeName,
    email,
    phone,
    pujaName,
    bookingDate,
    amount,
    status,
    address,
  } = req.body;

  const booking = await Booking.create({
    bookingId,
    devoteeName,
    email,
    phone,
    pujaName,
    bookingDate,
    amount,
    status,
    address,
  });

  res.status(201).json({
    success: true,
    message: "Booking created successfully",
    data: booking,
  });
});


//Update Booking 
export const updateBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  res.status(200).json({
    success: true,
    message: "Booking updated successfully",
    data: booking,
  });
});

export const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const allowedStatuses = [
    "Pending",
    "Confirmed",
    "In Progress",
    "Completed",
  ];

  if (!allowedStatuses.includes(status)) {
    res.status(400);
    throw new Error("Invalid booking status");
  }

  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  res.status(200).json({
    success: true,
    message: "Booking status updated successfully",
    data: booking,
  });
});

// @desc Delete a booking
// @route DELETE /api/bookings/:id
export const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findByIdAndDelete(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  res.status(200).json({
    success: true,
    message: "Booking deleted successfully",
    data: booking,
  });
});

