import axios from "axios";
import config from "./config";

const callApi = async (
  url: string,
  method = "get",
  data: any = null,
  headers = {
    tenantid: "penaid",
  }
) => {
  const baseURL = config.devPLA;
  try {
    const response = await axios({
      url: `${baseURL}${url}`,
      method,
      data,
      headers,
    });

    return response.data;
  } catch (error) {
    // Handle API request errors here
    throw error;
  }
};

export default callApi;
