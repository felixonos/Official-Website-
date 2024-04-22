import { fetchBlogWrapper } from "../../app/utils/fetchWrapper/fetchWrapper";

type ListBlogsParams = {
  page?: string;
  per_page?: string;
  categories?: string;
  search?: string;
};
export const blogService = {
  listBlogs: async (params: ListBlogsParams) => {
    const q = Object.entries(params)
      .map(([key, value]) => {
        return `${key}=${value}`;
      })
      .join("&");
    try {
      const response = await fetchBlogWrapper.get(`posts?${q}`);
      return response.data;
    } catch (error) {
      console.log(error, "error");
      throw error;
    }
  },

  listCategories: async (parent: string) => {
    try {
      const response = await fetchBlogWrapper.get(
        `categories?parent=${parent}`
      );
      return response.data;
    } catch (error) {
      console.log(error, "error");
      throw error;
    }
  },

  getSinglePost: async (id: string) => {
    try {
      const response = await fetchBlogWrapper.get(`posts/${id}`);
      return response.data;
    } catch (error) {
      console.log(error, "error");
      throw error;
    }
  },
};

export default blogService;
