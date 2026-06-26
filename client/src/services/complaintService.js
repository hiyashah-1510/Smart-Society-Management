import api from "./api";

export const getComplaints = async () => {
  const res = await api.get("/complaints");

  return res.data.complaints || [];
};

export const addComplaint = async (
  data
) => {
  const res = await api.post(
    "/complaints",
    data
  );

  return res.data;
};

export const updateComplaintStatus =
  async (id, status) => {
    const res = await api.put(
      `/complaints/status/${id}`,
      { status }
    );

    return res.data;
  };

export const deleteComplaint =
  async (id) => {
    const res = await api.delete(
      `/complaints/${id}`
    );

    return res.data;
  };