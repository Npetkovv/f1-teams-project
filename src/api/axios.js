import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://api.jolpi.ca/ergast/f1', 
});

export default axiosInstance;