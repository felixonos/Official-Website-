import { fetchFAQWrapper, fetchPlaFAQWrapper } from "@/app/utils/fetchWrapper/fetchWrapper";

const userService = {
  loadFAQData: async () => {
    try {
      const res = await fetchFAQWrapper.get("list");
      const pensionersFAQResponse = await fetchPlaFAQWrapper.get("list");
      return res.data;
    } catch (error) {
      throw error;
    }
  },
  loadPlaFAQData: async () => {
    try {
      const res = await fetchPlaFAQWrapper.get("list");
      return res.data;
    } catch (error) {
      throw error;
    }
  },
};
export default userService;
