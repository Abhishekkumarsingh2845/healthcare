import api from '../BaseApi';

export const getBanner = async () => {
  try {
    const res = await api.get('/banners');
    console.log('Response from /banners:', res.data);
    return res.data;
  } catch (error) {
    console.error('Error fetching banners:', error);
    throw error;
  }
};






export const getBannerDetail = async (bannerId: string) => {
  try {
    const res = await api.get(`/banner/${bannerId}`);
    console.log('Banner Detail Response:',  JSON.stringify(res.data));
    return res.data;
  } catch (error) {
    console.error('Error fetching banner detail:', error);
    throw error;
  }
};



export const getApplication = async () => {
  try {
    const res = await api.get(`/application/all`);
    console.log('Applications Detail Response:', res.data);
    return res.data;
  } catch (error) {
    console.error('Error fetching banner detail:', error);
    throw error;
  }
};
