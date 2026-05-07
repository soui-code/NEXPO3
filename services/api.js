import axios from "axios";

const API = "http://192.168.100.10:3000";

export const getUsers = () => axios.get(`${API}/users`);
export const addUser = (data) => axios.post(`${API}/users`, data);