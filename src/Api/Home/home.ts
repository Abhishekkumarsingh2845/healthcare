import api from "../BaseApi"

export const getBanner = async () => {
  try {
    const res = await api.get("/banners"); // ✅ await the API call
    console.log("Response from /banners:", res.data);
    return res.data; // ✅ return data so React Query can use it
  } catch (error) {
    console.error("Error fetching banners:", error);
    throw error; // ✅ rethrow so React Query handles it
  }
};
export const getBannerDetail = async (bannerId: string) => {
  try {
    const res = await api.get(`/banner/${bannerId}`);
    console.log("Banner Detail Response:", res.data);
    return res.data;
  } catch (error) {
    console.error("Error fetching banner detail:", error);
    throw error;
  }
};
