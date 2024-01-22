import { fetchFAQWrapper } from "@/app/utils/fetchWrapper/fetchWrapper";

const userService = {
  loadFAQData: async () => {
    try {
      const res = await fetchFAQWrapper.get("list");
      return res.data;
    } catch (error) {
      throw error;
    }
  },
};
export default userService;
