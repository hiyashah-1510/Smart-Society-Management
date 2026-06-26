import axios from "axios";

const API =
  "http://localhost:9013/api/visitors";

export const getVisitors =
  async () => {
    const res =
      await axios.get(API);

    return res.data.visitors;
  };

export const addVisitor =
  async (data) => {
    const res =
      await axios.post(
        API,
        data
      );

    return res.data;
  };

export const approveVisitor =
  async (
    id,
    approvedBy
  ) => {
    const res =
      await axios.put(
        `${API}/approve/${id}`,
        { approvedBy }
      );

    return res.data;
  };

export const rejectVisitor =
  async (id) => {
    const res =
      await axios.put(
        `${API}/reject/${id}`
      );

    return res.data;
  };

export const visitorExit =
  async (id) => {
    const res =
      await axios.put(
        `${API}/exit/${id}`
      );

    return res.data;
  };

export const deleteVisitor =
  async (id) => {
    const res =
      await axios.delete(
        `${API}/${id}`
      );

    return res.data;
  };