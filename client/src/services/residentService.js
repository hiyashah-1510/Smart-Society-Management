import api from "./api";

export const getResidents = async () => {
  const res = await api.get("/residents");

  return res.data;
};

export const addResident = async (
  data
) => {
  const res = await api.post(
    "/residents",
    data
  );

  return res.data;
};

export const updateResident = async (
  id,
  data
) => {
  const res = await api.put(
    `/residents/${id}`,
    data
  );

  return res.data;
};

export const deleteResident = async (
  id
) => {
  const res = await api.delete(
    `/residents/${id}`
  );

  return res.data;
};