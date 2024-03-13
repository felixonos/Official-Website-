import { fetchFAQWrapper, fetchPlaFAQWrapper } from "@/app/utils/fetchWrapper/fetchWrapper";
import axios from "axios";

const userService = {
  loadFAQData: async () => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_SEO_BASE_URL
      const response = await axios.get(`${baseUrl}faq1.json`);
      return JSON.parse(response.data);
    } catch (error) {
      throw error;
    }
  },
  loadPlaFAQData: async () => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_SEO_BASE_URL
      const response = await axios.get(`${baseUrl}faq.json`);
      return JSON.parse(response.data);
    } catch (error) {
      throw error;
    }
  },
};
export default userService;
