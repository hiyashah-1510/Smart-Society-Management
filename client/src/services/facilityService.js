import api from "./api";

export const getBookings = async () => {
    const res = await api.get("/facilities");
    return res.data.bookings || [];
};

export const createBooking = async (data) => {
    const res = await api.post("/facilities", data);
    return res.data;
};

export const approveBooking = async (id) => {
    const res = await api.put(`/facilities/approve/${id}`);
    return res.data;
};

export const rejectBooking = async (id) => {
    const res = await api.put(`/facilities/reject/${id}`);
    return res.data;
};

export const cancelBooking = async (id) => {
    const res = await api.put(`/facilities/cancel/${id}`);
    return res.data;
};

export const deleteBooking = async (id) => {
    const res = await api.delete(`/facilities/${id}`);
    return res.data;
};