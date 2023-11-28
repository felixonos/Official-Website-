// export const cancelTokenSources: CancelTokenSource[] = [];

import { fetchUniversityWrapper } from "../../app/utils/fetchWrapper/fetchWrapper";

export const universityService = {
  listUniversities: async (isDefault:boolean) => {
    try {
      let query= isDefault? `?isDefault=${isDefault}` : ""
      const response = await fetchUniversityWrapper.get(`public/list${query}`);
      return response.data;
    } catch (error) {
      console.log(error, "error");
      throw error;
    }
  },
};

export default universityService;
