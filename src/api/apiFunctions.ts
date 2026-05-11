import { axiosInstance } from "./api";

export const search = async (city: string, apikey: string) => {
  try {
    const res = await axiosInstance.get(
      `weather?q=${city}&units=metric&appid=${apikey}`,
    );
    console.log(res?.data);
    return res?.data;
  } catch (error: any) {
    // return null;
    throw new Error(error?.response?.data?.message || error?.message || "Something went wrong !!");
  }
};
