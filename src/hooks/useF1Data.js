import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../api/axios';

export const useF1Data = (endpoint) => {
  return useQuery({
    queryKey: [endpoint],
    queryFn: async () => {
      // Променяме пътя, за да вземем отборите за 2026 
      const response = await axiosInstance.get(`/2026/${endpoint}.json`);
      return response.data.MRData;
    },
  });
};
