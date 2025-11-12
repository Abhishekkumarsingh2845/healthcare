import api from '../BaseApi';

export interface UpdateProfileBody {
  name: string;
  email: string;
  phone: string;
  // Add any extra fields your backend expects (optional)
  // profileImage?: string;
}

export interface UpdateProfileResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    phone: string;
    profileImage?: string;
    updatedAt?: string;
  };
}

export const updateProfile = async (
  body: UpdateProfileBody,
): Promise<UpdateProfileResponse> => {
  try {
    const response = await api.put('/update-user', body, {
      headers: { 'Content-Type': 'application/json' },
    });
  return response?.data ?? response;
  } catch (error) {
    console.error('update user failed:', error);
    throw error;
  }
};


export const getProfile = async () => {
  try {
    const response = await api.get('/user', {
      headers: { 'Content-Type': 'application/json' },
    });
    console.log('Get profile response data::', response.data);
    return response.data;
    
  } catch (error) {
    console.error('update user failed:', error);
    throw error;
  }
};
