import axios from "axios";
import config from "./config";

const callApi = async (
  url: string,
  method = "get",
  data: any = null,
) => {
  const baseURL = process.env.NEXT_PUBLIC_PLA_USER_SERVICE_URL
  try {
    const response = await axios({
      url: `${baseURL}${url}`,
      method,
      data,
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    // Handle API request errors here
    throw error;
  }
};

export default callApi;
