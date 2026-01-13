import axios from "axios";

const BASE_URL = "http://localhost:8082/api";

export const saveTrip = (trip) => {
  return axios.post(`${BASE_URL}/trips`, trip);
};

export const getAllTrips = () => {
  return axios.get(`${BASE_URL}/trips`);
};

export const addExpense = (tripId, expense) => {
  return axios.post(`${BASE_URL}/trips/${tripId}/expenses`, expense);
};

export const getExpensesByTrip = (tripId) => {
  return axios.get(`${BASE_URL}/trips/${tripId}/expenses`);
};
export const updateExpense = (expenseId, expense) => {
  return axios.put(`${BASE_URL}/trips/expenses/${expenseId}`, expense);
};
export const downloadWeeklyReport = (start, end) => {
  return axios.get(`${BASE_URL}/reports/weekly`, {
    params: { start, end },
    responseType: "blob"
  });
};
export const deleteExpense = (id) => {
  return axios.delete(`${BASE_URL}/trips/expenses/${id}`);
};

export const deleteTrip = (id) => {
  return axios.delete(`${BASE_URL}/trips/${id}`);
};




